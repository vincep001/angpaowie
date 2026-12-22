const BUCKET_NAME = "angpao-images";

export async function cleanupExpiredAngpaos(supabase) {
    const cutoff = new Date().toISOString();

    const { data: expiredAngpaos, error: fetchError } = await supabase
        .from("angpaos")
        .select("id, image_path")
        .lte("expires_at", cutoff)
        .order("expires_at", { ascending: true })
        .limit(100);

    if (fetchError) {
        throw new Error("Unable to retrieve expired angpaos.");
    }

    if (expiredAngpaos.length === 0) {
        return 0;
    }

    const imagePaths = expiredAngpaos.map((angpao) => angpao.image_path);
    const ids = expiredAngpaos.map((angpao) => angpao.id);

    const { error: storageError } = await supabase.storage
        .from(BUCKET_NAME)
        .remove(imagePaths);

    if (storageError) {
        throw new Error("Unable to delete expired images.");
    }

    const { error: databaseError } = await supabase
        .from("angpaos")
        .delete()
        .in("id", ids)
        .lte("expires_at", cutoff);

    if (databaseError) {
        throw new Error("Unable to delete expired records.");
    }

    return ids.length;
}