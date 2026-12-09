/**
 * ERP settings server actions — change password + store settings.
 *
 * RECOVERED from deployed module `actions-CgQRfqp7.js`, rewritten clean.
 * Server actions registered as `ea11fdd7e680#updatePassword` /
 * `ea11fdd7e680#updateStoreSettings`.
 *
 * Original path: src/app/erp/(dashboard)/settings/actions.ts
 */
"use server";

import { supabase } from "@/lib/supabase";

export async function updatePassword(formData) {
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (!password || password.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }
  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const { error } = await supabase.auth.updateUser({ password });
  return error ? { error: error.message } : { success: true };
}

export async function updateStoreSettings(formData) {
  const settings = {
    contact_email: formData.get("contact_email"),
    phone_number: formData.get("phone_number"),
    whatsapp_number: formData.get("whatsapp_number"),
    instagram_url: formData.get("instagram_url"),
    facebook_url: formData.get("facebook_url"),
    tiktok_url: formData.get("tiktok_url"),
    announcement_text: formData.get("announcement_text"),
    announcement_active: formData.get("announcement_active") === "on",
  };

  // site_settings is a single-row table (id = 1).
  const { error } = await supabase
    .from("site_settings")
    .update(settings)
    .eq("id", 1);

  return error ? { error: error.message } : { success: true };
}
