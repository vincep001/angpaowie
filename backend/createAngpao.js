const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const BUCKET_NAME = "angpao-images";

function errorResponse(message, status) {
    return Response.json({
        status: "error",
        message: message
    }, { status: status });
}


// createangpao.js

export async function createAngpao(request, supabase) {

    let formData;

    try {
        formData = await request.formData();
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


    // making uniqued ID's

    const id = crypto.randomUUID();
    const extension = allowedTypes[image.type];
    const imagePath = `${id}.${extension}`;


    // img uploading

    const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(imagePath, await image.arrayBuffer(), {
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