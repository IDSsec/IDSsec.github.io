import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { toPerson } from "@/lib/people";
import PersonForm from "../../PersonForm";

export const dynamic = "force-dynamic";

export default async function EditPersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = await prisma.person.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <>
      <h1 className="headline text-3xl mb-8">Edit member</h1>
      <PersonForm initial={toPerson(row)} />
    </>
  );
}
