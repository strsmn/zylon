/**
 * Lead management server actions.
 *
 * RECOVERED from deployed module `actions-fVTVrva8.js`, rewritten clean.
 * Server actions registered as `92ac7d6313df#updateLeadStatus` /
 * `92ac7d6313df#deleteLead`.
 *
 * Original path: src/app/erp/(dashboard)/leads/actions.ts
 */
"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function updateLeadStatus(leadId, status) {
  const { error } = await supabase
    .from("leads")
    .update({ status })
    .eq("id", leadId);

  if (error) return { error: error.message };
  revalidatePath("/erp/leads");
}

export async function deleteLead(leadId) {
  const { error } = await supabase.from("leads").delete().eq("id", leadId);
  if (error) return { error: error.message };
  revalidatePath("/erp/leads");
}
