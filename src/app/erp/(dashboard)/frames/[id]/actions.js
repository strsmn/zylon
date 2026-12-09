/**
 * Frame CRUD server actions for the ERP frame editor.
 *
 * RECOVERED from deployed module `actions-BobB2GWD.js`, rewritten clean
 * (the deployed module also had the zod library bundled in; only the
 * application code is kept here). Server actions registered as
 * `a62a5e1e3eaf#saveFrame` / `a62a5e1e3eaf#deleteFrame`.
 *
 * Original path: src/app/erp/(dashboard)/frames/[id]/actions.ts
 */
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

// Storage bucket that holds frame artwork. Public bucket; objects are
// addressed as "<collection>/<frame-id>.<ext>".
const STORAGE_BUCKET = "pdi";

const frameSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  collection: z.string().min(1, "Collection is required"),
  subject_matter: z.string(),
  description: z.string(),
  price: z.coerce.number().min(0),
  dimensions: z.string(),
  frame_type: z.string(),
  frame_color: z.string(),
  mood: z.string(),
  stock_status: z.string(),
  is_limited_edition: z.boolean(),
});

export async function saveFrame(formData, mode) {
  const isNew = mode === "new";
  const frameId = isNew ? formData.get("id") : mode;

  if (!frameId) return { error: "ID is required" };

  const candidate = {
    id: frameId,
    title: formData.get("title"),
    collection: formData.get("collection"),
    subject_matter: formData.get("subject_matter"),
    description: formData.get("description"),
    price: formData.get("price"),
    dimensions: formData.get("dimensions"),
    frame_type: formData.get("frame_type"),
    frame_color: formData.get("frame_color"),
    mood: formData.get("mood"),
    stock_status: formData.get("stock_status"),
    is_limited_edition: formData.get("is_limited_edition") === "true",
  };

  const parsed = frameSchema.safeParse(candidate);
  if (!parsed.success) {
    console.error("Validation error:", parsed.error.flatten());
    return { error: `Validation failed: ${parsed.error.issues[0].message}` };
  }

  const frame = parsed.data;
  let imagePath;

  const image = formData.get("image");
  if (image && image.size > 0) {
    const ext = image.name.split(".").pop();
    const objectPath = `${frame.collection}/${frame.id}.${ext}`;
    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, image, { upsert: true });
    if (error) {
      console.error("Upload error:", error);
      return { error: `Failed to upload image: ${error.message}` };
    }
    imagePath = objectPath;
  }

  if (isNew) {
    if (!imagePath) return { error: "An image is required for new frames" };
    const { error } = await supabase
      .from("frames")
      .insert([{ ...frame, image_path: imagePath }]);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase
      .from("frames")
      .update({ ...frame, ...(imagePath ? { image_path: imagePath } : {}) })
      .eq("id", frameId);
    if (error) return { error: error.message };
  }

  revalidatePath("/erp");
  redirect("/erp");
}

export async function deleteFrame(frameId) {
  const { error } = await supabase.from("frames").delete().eq("id", frameId);
  if (error) return { error: error.message };
  revalidatePath("/erp");
  redirect("/erp");
}
