/**
 * ERP authentication — Supabase password sign-in server action.
 *
 * RECOVERED from deployed module `actions-CsaAg-2R.js`, rewritten clean.
 * Server action registered as `938f97166579#login`.
 *
 * Original path: src/app/erp/login/actions.ts
 */
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

export async function login(formData) {
  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (error) return { error: error.message };

  // Refresh the /erp layout's auth-dependent cached output, then enter.
  revalidatePath("/erp", "layout");
  redirect("/erp");
}
