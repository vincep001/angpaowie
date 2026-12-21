function jsonResponse(payload, status = 200) {

    return Response.json(payload, {
        status: status,
        headers: {
            "Cache-Control": "no-store"
        }
    });
}


// retrieval

export async function getAngpao(id, supabase) {


    // id validation

    const uuidPattern =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(id)) {
        return jsonResponse({
            status: "error",
            message: "Invalid angpao ID."
        }, 400);
    }


    // finding angpao

    const { data, error } = await supabase
        .from("angpaos")
        .select("message, image_path, expires_at")
        .eq("id", id)
        .maybeSingle();

    if (error) {
        return jsonResponse({
            status: "error",
            message: "Failed to retrieve angpao."
        }, 500);
    }

    if (!data) {
        return jsonResponse({
            status: "error",
            message: "Angpao not found or expired."
        }, 404);
    }


    // expires check

    const remainingSeconds = Math.floor(
        (new Date(data.expires_at).getTime() - Date.now()) / 1000
    );

    if (remainingSeconds <= 0) {
        return jsonResponse({
            status: "error",
            message: "This angpao has expired."
        }, 410);
    }


    // tempo img retrieval

    const { data: imageData, error: imageError } =
        await supabase.storage
            .from("angpao-images")
            .createSignedUrl(
                data.image_path,
                Math.min(300, remainingSeconds)
            );

    if (imageError) {
        return jsonResponse({
            status: "error",
            message: "Failed to retrieve image."
        }, 500);
    }


    // SUCCESS

    return jsonResponse({
        status: "ok",
        message: data.message,
        imageUrl: imageData.signedUrl
    });
}