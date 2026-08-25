import type { Metadata } from "next";
import { ArchiveGrid } from "@/components/archive/ArchiveGrid";
import { ArchiveShell } from "@/components/archive/ArchiveShell";
import {
  ARCHIVE_PROJECT_PARAM,
  resolveArchiveProject,
} from "@/lib/archive/content";

export const metadata: Metadata = {
  title: "Archive",
  description: "Selected brand and packaging work.",
};

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initialProject = resolveArchiveProject(params[ARCHIVE_PROJECT_PARAM]);

  return (
    <main>
      <ArchiveShell initialProject={initialProject}>
        <ArchiveGrid />
      </ArchiveShell>
    </main>
  );
}
