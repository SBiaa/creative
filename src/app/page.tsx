import { Cadastro } from "@/components/Cadastro";
import { Catalogos } from "@/components/Catalogos";
import { ComoFunciona } from "@/components/ComoFunciona";
import { Footer } from "@/components/Footer";
import { Ganhos } from "@/components/Ganhos";
import { Header } from "@/components/Header";
import { Hero, Strip } from "@/components/Hero";
import { PorQue } from "@/components/PorQue";
import { Produtos } from "@/components/Produtos";

export default function Home() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Catalogos />
        <Produtos />
        <ComoFunciona />
        <PorQue />
        <Ganhos />
        <Cadastro />
      </main>
      <Footer />
    </div>
  );
}
