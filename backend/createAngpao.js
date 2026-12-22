const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const MAX_REQUEST_SIZE = MAX_IMAGE_SIZE + 64 * 1024; // 64KB for form data overhead
const BUCKET_NAME = "angpao-images";

function errorResponse(message, status) {
    return Response.json({
        status: "error",
        message: message
    }, { status: status });
}


function hasValidImageSignature(bytes, mimeType) {

    const matches = (signature, offset = 0) =>
        signature.every((byte, index) =>
            bytes[offset + index] === byte
        );

    if (mimeType === "image/png") {
        return matches([
            0x89, 0x50, 0x4E, 0x47,
            0x0D, 0x0A, 0x1A, 0x0A
        ]);
    }

    if (mimeType === "image/jpeg") {
        return matches([0xFF, 0xD8, 0xFF]);
    }

    if (mimeType === "image/webp") {
        return  matches([0x52, 0x49, 0x46, 0x46]) &&
                matches([0x57, 0x45, 0x42, 0x50, 0x56, 0x50], 8);
    }

    return false;
}

// createangpao.js

export async function createAngpao(request, supabase) {

const contentType = request.headers.get("Content-Type") || "";

if (!/^multipart\/form-data(?:\s*;|$)/i.test(contentType)) {
    return errorResponse("Unsupported form type.", 415);
}

let formData;

try {
    if (!request.body) {
        return errorResponse("Missing form data.", 400);
    }

    const reader = request.body.getReader();
    const chunks = [];
    let totalSize = 0;

    while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        totalSize += value.byteLength;

        if (totalSize > MAX_REQUEST_SIZE) {
            await reader.cancel().catch(() => {});
            return errorResponse("Request too large.", 413);
        }

        chunks.push(value);
    }

    formData = await new Response(new Blob(chunks), {
        headers: {
            "Content-Type": contentType
        }
    }).formData();

} catch {
    return errorResponse("Invalid form data.", 400);
}

    const message = formData.get("message");
    const image = formData.get("image");




    // mess validation

    if (
        typeof message !== "string" ||
        !message.trim() ||
        message.trim().length > 250
    ) {
        return errorResponse("Invalid Christmas message.", 400);
    }


    // img validation

    const allowedTypes = {
        "image/png": "png",
        "image/jpeg": "jpg",
        "image/webp": "webp"
    };

    if (
        !(image instanceof File) ||
        image.size === 0 ||
        image.size > MAX_IMAGE_SIZE ||
        !Object.hasOwn(allowedTypes, image.type)
    ) {
        return errorResponse("Invalid image.", 400);
    }



    const imageBuffer = await image.arrayBuffer();

        if (!hasValidImageSignature(
        new Uint8Array(imageBuffer),
        image.type
)) {
        return errorResponse("Invalid image file.", 400);
}
    // making uniqued ID's

    const id = crypto.randomUUID();
    const extension = allowedTypes[image.type];
    const imagePath = `${id}.${extension}`;


    // img uploading

    const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(imagePath, imageBuffer, {
            contentType: image.type,
            upsert: false
        });

    if (uploadError) {
        return errorResponse("Image upload failed.", 500);
    }


    // saving to database

    const { error: databaseError } = await supabase
        .from("angpaos")
        .insert({
            id: id,
            message: message.trim(),
            image_path: imagePath
        });

    if (databaseError) {

        // Attempt to remove uploaded image if saving fails

        await supabase.storage
            .from(BUCKET_NAME)
            .remove([imagePath]);

        return errorResponse("Failed to save angpao.", 500);
    }


    // SUCCESS

    return Response.json({
        status: "ok",
        id: id
    }, { status: 201 });
}