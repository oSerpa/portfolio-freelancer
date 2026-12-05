import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BarraProgresso from "@/components/fx/BarraProgresso";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <BarraProgresso />
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFlutuante />
    </>
  );
}
