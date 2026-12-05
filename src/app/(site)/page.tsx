import Hero from "@/components/Hero";
import Servicos from "@/components/Servicos";
import Modelos from "@/components/Modelos";
import Laboratorio from "@/components/Laboratorio";
import Processo from "@/components/Processo";
import Contato from "@/components/Contato";

export default function Home() {
  return (
    <>
      <Hero />
      <Servicos />
      <Modelos />
      <Laboratorio />
      <Processo />
      <Contato />
    </>
  );
}
