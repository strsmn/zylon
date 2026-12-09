/**
 * Collection CRUD server actions.
 *
 * RECOVERED from deployed module `actions-C3SNnY-e.js`, rewritten clean.
 * Server actions registered as `de33682dac86#addCollection` /
 * `de33682dac86#deleteCollection`.
 *
 * Original path: src/app/erp/(dashboard)/collections/actions.ts
 */
"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function addCollection(formData) {
  const name = formData.get("name");
  if (!name) return { error: "Name is required" };

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const { error } = await supabase
    .from("collections")
    .insert([{ name, slug }]);

  if (error) {
    // 23505 = unique_violation
    return error.code === "23505"
      ? { error: "A collection with this slug already exists." }
      : { error: error.message };
  }

  revalidatePath("/erp/collections");
  revalidatePath("/erp/frames/[id]", "page");
}

export async function deleteCollection(collectionId) {
  const { error } = await supabase
    .from("collections")
    .delete()
    .eq("id", collectionId);

  if (error) return { error: error.message };

  revalidatePath("/erp/collections");
  revalidatePath("/erp/frames/[id]", "page");
}
