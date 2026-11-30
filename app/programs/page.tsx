import type { Metadata } from "next";
import { programs } from "@/lib/site";
import PageHead from "@/components/PageHead";
import ProgramCard from "@/components/ProgramCard";

export const metadata: Metadata = { title: "What we do", description: "Our programs empower young people through education, mentorship, creative arts, sports, enterprise and community development." };

export default function Programs() {
  return (
    <>
      <PageHead title="What we do" intro="Our programs create different paths for young people to learn, create, lead and build livelihoods." />
      <section className="section"><div className="wrap"><div className="grid">{programs.map((p) => (<ProgramCard key={p.slug} p={p} />))}</div></div></section>
    </>
  );
}
