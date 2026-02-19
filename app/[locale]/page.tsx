import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import ParaVendedores from "@/components/sections/ParaVendedores";
import ParaCompradores from "@/components/sections/ParaCompradores";
import ImoveisDestaque from "@/components/sections/ImoveisDestaque";
import Testemunhos from "@/components/sections/Testemunhos";
import CTAFinal from "@/components/sections/CTAFinal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Sobre />
      <ParaVendedores />
      <ParaCompradores />
      <ImoveisDestaque />
      <Testemunhos />
      <CTAFinal />
    </>
  );
}
