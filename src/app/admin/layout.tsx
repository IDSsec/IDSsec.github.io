import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import LogoutButton from "./LogoutButton";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await isAdmin();
  const pathname = (await headers()).get("x-pathname") ?? "";
  // The login page is reachable without a session; everything else under /admin requires one.
  if (!admin && !pathname.startsWith("/admin/login")) redirect("/admin/login");

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-nus-blue px-2 py-0.5 text-[11px] font-bold text-white border-b-2 border-nus-orange">IDSec ADMIN</span>
          <Link href="/admin" className="text-[15px] font-semibold tracking-tight">Group Members</Link>
          <Link href="/people" className="text-[13px] text-muted hover:underline" target="_blank">View public page ↗</Link>
        </div>
        {admin && <LogoutButton />}
      </div>
      {children}
    </div>
  );
}
