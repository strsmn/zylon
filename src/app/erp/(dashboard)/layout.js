/**
 * /erp/(dashboard) layout — auth-guarded shell for the back office.
 *
 * RECOVERED from deployed module `layout-cGUhI_cp.js`, rewritten clean.
 * In the deployed bundle the Sidebar was referenced through a compiled
 * client-component reference (id 88f10e6ea28d); this rewrite imports the
 * recovered component directly.
 *
 * Original path: src/app/erp/(dashboard)/layout.tsx
 */
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";

export default async function DashboardLayout({ children }) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/erp/login");

  return (
    <div className="flex flex-col md:flex-row h-screen bg-white text-black font-sans overflow-hidden">
      <Sidebar userEmail={user?.email} />
      <main className="flex-1 overflow-auto bg-gray-50/50">{children}</main>
    </div>
  );
}
