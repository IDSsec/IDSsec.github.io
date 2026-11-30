"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      className="text-red-600 hover:underline disabled:opacity-50"
      disabled={busy}
      onClick={async () => {
        if (!confirm(`Delete ${name}? This cannot be undone.`)) return;
        setBusy(true);
        const res = await fetch(`/api/people/${id}`, { method: "DELETE" });
        setBusy(false);
        if (res.ok) router.refresh();
        else alert((await res.json().catch(() => ({}))).error ?? "Delete failed");
      }}
    >
      {busy ? "Deleting…" : "Delete"}
    </button>
  );
}
