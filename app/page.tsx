import { createCms } from "v0-cms";
import config from "@/v0-cms.config";

const cms = createCms({ config });

import { Hero } from "@/components/hero";
import { AboutShort } from "@/components/about-short";
import { Experience } from "@/components/experience";
import { Authority } from "@/components/authority";
import { Projects } from "@/components/projects";
import { Stack } from "@/components/stack";
import { About } from "@/components/about";
// import { Referral } from "@/components/referral"; // Removido da página principal (não faz sentido para recrutadores). Código preservado.
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default async function Home() {
  const [entries, projects] = await Promise.all([
    cms.getEntries("experience"), cms.getEntries("projects"),
  ]);
  return (
    <main className="min-h-screen">
      {/*
        =====================================================
        ESTRUTURA ORIGINAL (preservada para fácil restauração)
        =====================================================

      <Hero />
      <Authority />
      <Projects />
      <Stack />
      <About />
      <Referral />
      <Contact />
      <Footer />
      */}

      {/*
        =====================================================
        NOVA ESTRUTURA (foco recrutadores / gestores técnicos)
        Hero → Sobre (curto) → Experiência → Projetos →
        Tecnologias → Resultados → Sobre completo → Contato
        =====================================================
      */}
      <Hero />
      <AboutShort />
      <Experience entries={entries.map(({ data }) => data)} />
      <Projects entries={projects.map(({ data, slug }) => ({ ...data, slug }))} />
      <Stack />
      <Authority />
      <About />
      {/* <Referral /> Seção de indicações removida da página principal (apenas comentada, não apagada) */}
      <Contact />
      <Footer />
    </main>
  );
}
