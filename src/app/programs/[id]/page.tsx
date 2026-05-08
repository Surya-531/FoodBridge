import { notFound } from "next/navigation";
import { programs } from "@/data/programs";
import ProgramDetail from "./ProgramDetail";

export async function generateStaticParams() {
  return programs.map((p) => ({ id: p.id }));
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const program = programs.find((p) => p.id === id);
  if (!program) notFound();
  return <ProgramDetail program={program} />;
}
