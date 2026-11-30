import type { Metadata } from "next";
import { programs } from "@/lib/site";
import PageHead from "@/components/PageHead";
import ProgramCard from "@/components/ProgramCard";

export const metadata: Metadata = { title: "What we do", description: "Our six program areas: sports, film and arts, advertising, scholarships, youth and economic empowerment." };

export default function Programs() {
  return (
    <>
      <PageHead title="What we do" intro="Six program areas that take young people from the football pitch to school, skills and work." />
      <section className="section"><div className="wrap"><div className="grid">{programs.map((p) => (<ProgramCard key={p.slug} p={p} />))}</div></div></section>
    </>
  );
}
