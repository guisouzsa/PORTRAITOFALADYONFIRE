import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { modules } from "@/data/modules";
import { moduleContent } from "@/data/moduleContent";
import { Navigation } from "@/components/Navigation/Navigation";
import { Footer } from "@/components/Footer/Footer";
import { ModuleHero } from "@/components/ModulePage/ModuleHero";
import { ModuleExplorer } from "@/components/ModulePage/ModuleExplorer";
import { ModuleInteractive } from "@/components/ModulePage/ModuleInteractive";
import { RelatedModules } from "@/components/ModulePage/RelatedModules";
import { BackToAtlas } from "@/components/ModulePage/BackToAtlas";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({ params }: PageProps<"/atlas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const atlasModule = modules.find((m) => m.slug === slug);
  if (!atlasModule) return {};

  const title = `ATLAS — ${atlasModule.name}`;
  return {
    title,
    description: atlasModule.description,
    alternates: { canonical: `/atlas/${atlasModule.slug}` },
    openGraph: { title, description: atlasModule.description, type: "website" },
  };
}

export default async function ModulePage({ params }: PageProps<"/atlas/[slug]">) {
  const { slug } = await params;
  const index = modules.findIndex((m) => m.slug === slug);
  if (index === -1) notFound();

  const atlasModule = modules[index];
  const content = moduleContent[atlasModule.kind];

  return (
    <>
      <Navigation />
      <main>
        <ModuleHero module={atlasModule} index={index} statement={content.statement} />
        <ModuleExplorer label={content.exploreLabel} items={content.explore} />
        <ModuleInteractive
          kind={atlasModule.kind}
          title={content.interactiveTitle}
          text={content.interactiveText}
        />
        <RelatedModules current={atlasModule.slug} />
        <BackToAtlas />
      </main>
      <Footer />
    </>
  );
}
