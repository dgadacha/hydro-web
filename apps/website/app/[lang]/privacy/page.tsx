import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { alternates } from "@/lib/alternates";
import { getDictionary, pageLocale } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.meta.privacyTitle, alternates: alternates(await pageLocale(), "/privacy") };
}

export default async function Privacy() {
  const t = await getDictionary();
  return <TextPage title={t.privacy.title} sections={t.privacy.sections} />;
}
