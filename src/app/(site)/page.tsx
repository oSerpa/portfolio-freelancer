import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import Modelos from "@/components/Modelos";
import Precos from "@/components/Precos";
import Laboratorio from "@/components/Laboratorio";
import Processo from "@/components/Processo";
import Contato from "@/components/Contato";

export default function Home() {
  return (
    <>
      <Hero />
      <Servicos />
      <Modelos />
      <Precos />
      <Laboratorio />
      <Processo />
      <Contato />
    </>
  );
}
