"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Person, PersonLinks, Role } from "@/lib/types";
import { roleLabels, roleOrder } from "@/data/people";
import Avatar from "@/components/Avatar";

const LINK_FIELDS: { key: keyof PersonLinks; label: string; placeholder: string }[] = [
  { key: "homepage", label: "Homepage", placeholder: "https://…" },
  { key: "email", label: "Email", placeholder: "name@nus.edu.sg" },
  { key: "scholar", label: "Google Scholar", placeholder: "https://scholar.google.com/…" },
  { key: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/…" },
  { key: "twitter", label: "X / Twitter", placeholder: "https://x.com/…" },
];

const input = "w-full rounded-xl border border-line bg-card px-3.5 py-2 text-[15px] outline-none focus:border-accent";
const label = "block text-[13px] font-medium text-muted mb-1";

export default function PersonForm({ initial }: { initial?: Person }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    role: (initial?.role ?? "phd") as Role,
    title: initial?.title ?? "",
    photo: initial?.photo ?? "",
    interests: initial?.interests.join(", ") ?? "",
    bio: initial?.bio ?? "",
    joined: initial?.joined ?? "",
    links: { ...(initial?.links ?? {}) } as PersonLinks,
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function upload(file: File) {
    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    setUploading(false);
    const json = await res.json();
    if (res.ok) set("photo", json.url);
    else setError(json.error ?? "Upload failed");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch(initial ? `/api/people/${initial.id}` : "/api/people", {
      method: initial ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setBusy(false);
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError((await res.json()).error ?? "Save failed");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label}>Name *</label>
            <input className={input} value={form.name} onChange={(e) => set("name", e.target.value)} required />
          </div>
          <div>
            <label className={label}>Category *</label>
            <select className={input} value={form.role} onChange={(e) => set("role", e.target.value as Role)}>
              {roleOrder.map((r) => <option key={r} value={r}>{roleLabels[r]}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className={label}>Position / title *</label>
          <input className={input} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="PhD Student (2024–)" required />
        </div>
        <div>
          <label className={label}>Research directions (comma separated)</label>
          <input className={input} value={form.interests} onChange={(e) => set("interests", e.target.value)} placeholder="Fuzzing, Kernel Security" />
        </div>
        <div>
          <label className={label}>Bio</label>
          <textarea className={input} rows={4} value={form.bio} onChange={(e) => set("bio", e.target.value)} />
        </div>
        <div>
          <label className={label}>Joined</label>
          <input type="date" className={input} value={form.joined} onChange={(e) => set("joined", e.target.value)} />
        </div>

        <fieldset>
          <legend className="text-[15px] font-semibold tracking-tight mb-3">Personal links</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {LINK_FIELDS.map((f) => (
              <div key={f.key}>
                <label className={label}>{f.label}</label>
                <input
                  className={input}
                  value={form.links[f.key] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(e) => set("links", { ...form.links, [f.key]: e.target.value })}
                />
              </div>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="space-y-4">
        <p className="text-[15px] font-semibold tracking-tight">Photo</p>
        <div className="card p-6 flex flex-col items-center gap-4">
          <Avatar name={form.name || "?"} photo={form.photo} size={140} />
          <label className="btn btn-secondary cursor-pointer text-[13px]">
            {uploading ? "Uploading…" : "Upload image"}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </label>
          <input className={input} value={form.photo} onChange={(e) => set("photo", e.target.value)} placeholder="…or paste an image URL" />
          {form.photo && <button type="button" className="text-[13px] text-muted hover:underline" onClick={() => set("photo", "")}>Remove photo</button>}
        </div>

        {error && <p className="text-[13px] text-red-600">{error}</p>}
        <div className="flex gap-3">
          <button className="btn btn-primary flex-1 justify-center" disabled={busy || uploading}>
            {busy ? "Saving…" : initial ? "Save changes" : "Create member"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => router.push("/admin")}>Cancel</button>
        </div>
      </aside>
    </form>
  );
}
