import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { alternates } from "@/lib/alternates";
import { getDictionary, pageLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.meta.legalTitle, alternates: alternates(await pageLocale(), "/legal") };
}

export default async function Legal() {
  const t = await getDictionary();
  return <TextPage title={t.legal.title} sections={t.legal.sections} />;
}
