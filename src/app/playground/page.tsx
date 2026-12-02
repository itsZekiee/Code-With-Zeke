import type { Metadata } from "next";
import { PlaygroundSection } from "@/components/sections/PlaygroundSection";
import { getPlaygroundItems } from "@/db/queries";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Interactive design token workbench, kinetic Canvas vector field, and live serverless API simulator.",
};

export default async function PlaygroundPage() {
  const items = await getPlaygroundItems();

  return <PlaygroundSection items={items} showFullLink={false} />;
}
