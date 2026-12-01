import { ArchiveGrid } from "@/components/archive/ArchiveGrid";
import { ArchiveShell } from "@/components/archive/ArchiveShell";
import { HomeBio } from "@/components/home/HomeBio";
import { HomeStageEntrance } from "@/components/home/HomeStageEntrance";
import { LogoGrid } from "@/components/home/LogoGrid";
import { PageWarp } from "@/components/home/PageWarp";
import {
  ARCHIVE_PROJECT_PARAM,
  archiveFeatureRows,
  resolveArchiveProject,
} from "@/lib/archive/content";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initialProject = resolveArchiveProject(params[ARCHIVE_PROJECT_PARAM]);

  return (
    <main>
      <HomeStageEntrance>
        <ArchiveShell initialProject={initialProject}>
          <ArchiveGrid rows={archiveFeatureRows} label="Featured work" />
          <HomeBio tone="dark" distort />
          <ArchiveGrid />
        </ArchiveShell>
        <LogoGrid />
      </HomeStageEntrance>
      <PageWarp />
    </main>
  );
}
