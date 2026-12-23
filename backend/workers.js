import { createClient } from "@supabase/supabase-js";
import { createAngpao } from "./createAngpao.js";
import { getAngpao } from "./getAngpao.js";
import { cleanupExpiredAngpaos } from "./cleaningExpiredAngpaos.js";

export default {
async fetch(request, env) {
    const url = new URL(request.url);

    const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
    },
    });

    // healthy check

    if (request.method === "GET" && url.pathname === "/api/health") {
    const { error } = await supabase.from("angpaos").select("id").limit(1);

    if (error) {
        return Response.json(
        {
            status: "error",
            message: "Database connection failed.",
            details: error.message,
        },
        { status: 500 },
        );
    }

    return Response.json({
        status: "ok",
        message: "ANGPAO-WIE backend is running!",
        database: "connected",
    });
    }

    // angpao endpoint
if (request.method === "POST" && url.pathname === "/api/angpaos") {

    try {

        const ip = request.headers.get("CF-Connecting-IP")
            || "unknown-client";

        const { success } =
            await env.CREATE_RATE_LIMITER.limit({
                key: ip
            });

        if (!success) {
            return Response.json({
                status: "error",
                message: "Too many requests. Please try again later."
            }, { status: 429 });
        }

        return await createAngpao(request, supabase);

    } catch {
        return Response.json({
            status: "error",
            message: "Unable to create angpao."
        }, { status: 500 });
    }
}

    // RETRIEVE ANGPAO ENDPOINT

    if (request.method === "GET" && url.pathname.startsWith("/api/angpaos/")) {
    const id = url.pathname.split("/").pop();

    try {
        return await getAngpao(id, supabase);
    } catch {
        return Response.json(
        {
            status: "error",
            message: "Unable to retrieve angpao.",
        },
        { status: 500 },
        );
    }
    }

    // 404 Not Found

    return new Response("Not Found", {
    status: 404,
    });

    


},

    async scheduled(controller, env) {
        const supabase = createClient(
            env.SUPABASE_URL,
            env.SUPABASE_SECRET_KEY,
            {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                },
            },
        );

        const deletedCount = await cleanupExpiredAngpaos(supabase);

        console.log(`Deleted ${deletedCount} expired angpaos.`);
    },
};
