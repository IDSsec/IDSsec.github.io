import Link from "next/link";
import { listPeople } from "@/lib/people";
import { roleLabels, roleOrder } from "@/data/people";
import DeleteButton from "./DeleteButton";
import Avatar from "@/components/Avatar";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const people = await listPeople();
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="headline text-3xl">Members</h1>
          <p className="subhead mt-1 text-[15px]">{people.length} people in the database.</p>
        </div>
        <Link href="/admin/people/new" className="btn btn-primary">+ Add member</Link>
      </div>

      {roleOrder.map((role) => {
        const list = people.filter((p) => p.role === role);
        if (!list.length) return null;
        return (
          <section key={role} className="mb-10">
            <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-wide text-muted">{roleLabels[role]}</h2>
            <div className="overflow-hidden rounded-2xl border border-line/60 bg-card">
              <table className="w-full text-[14px]">
                <thead className="bg-surface text-left text-[12px] uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Name</th>
                    <th className="px-4 py-2.5 font-medium hidden md:table-cell">Position</th>
                    <th className="px-4 py-2.5 font-medium hidden lg:table-cell">Research</th>
                    <th className="px-4 py-2.5 font-medium hidden md:table-cell">Links</th>
                    <th className="px-4 py-2.5 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60">
                  {list.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={p.name} photo={p.photo} size={36} />
                          <span className="font-medium">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted hidden md:table-cell">{p.title}</td>
                      <td className="px-4 py-3 text-muted hidden lg:table-cell">{p.interests.join(", ")}</td>
                      <td className="px-4 py-3 text-muted hidden md:table-cell">{Object.keys(p.links).join(", ") || "—"}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Link href={`/admin/people/${p.id}`} className="text-accent hover:underline mr-4">Edit</Link>
                        <DeleteButton id={p.id} name={p.name} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      {people.length === 0 && (
        <p className="text-muted">No members yet. Click “Add member”, or run <code>npm run db:seed</code> to load sample data.</p>
      )}
    </>
  );
}
