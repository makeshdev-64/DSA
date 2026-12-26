import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MODULES, getModuleLessons } from '@/lib/curriculum';
import { modulePatterns, moduleProblems, moduleVisualizers } from '@/lib/module-content';
import { ModuleHub } from '@/components/module-hub';

export const dynamicParams = false;

export function generateStaticParams() {
  return MODULES.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const mod = MODULES.find((item) => item.slug === slug);
  if (!mod) return { title: 'Module not found' };
  return {
    title: `${mod.title} · module ${mod.order}`,
    description: `${mod.description} Lessons, patterns with pseudocode, visualizers, and practice problems for ${mod.shortTitle}.`,
  };
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mod = MODULES.find((item) => item.slug === slug);
  if (!mod) notFound();
  return (
    <ModuleHub
      module={mod}
      lessons={getModuleLessons(mod.id)}
      patterns={modulePatterns(mod.id)}
      problems={moduleProblems(mod.id)}
      visualizers={moduleVisualizers(mod.id)}
    />
  );
}
