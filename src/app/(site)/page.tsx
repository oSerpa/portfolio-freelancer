import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import SuaPrevia from "@/components/SuaPrevia";
import Modelos from "@/components/Modelos";
import Precos from "@/components/Precos";
import Laboratorio from "@/components/Laboratorio";
import Processo from "@/components/Processo";
import Faq from "@/components/Faq";
import Contato from "@/components/Contato";

export default function Home() {
  return (
    <>
      <Hero />
      <Servicos />
      <SuaPrevia />
      <Modelos />
      <Precos />
      <Laboratorio />
      <Processo />
      <Faq />
      <Contato />
    </>
  );
}
