import { site } from "@/lib/site";
import { Sparkle } from "./ui";

export function Ganhos() {
  return (
    <section id="ganhos" className="container section-earn">
      <div className="earn">
        <Sparkle size={40} color="#ff8d0b" style={{ position: "absolute", left: "46%", top: 18 }} />
        <div className="earn__text">
          <h2 className="earn__title">
            Quanto você <em>ganha</em>
          </h2>
          <p>
            Quanto mais você vende, mais você ganha. {site.commissionRules}
          </p>
        </div>
        <div className="earn__cards">
          <div className="earn__big">
            <strong>{site.commission}</strong>
            <span>de comissão em cada venda</span>
          </div>
          <div className="earn__example">
            Ex.: vendeu <span className="nowrap">{site.exampleSale}</span> no mês,
            recebe <span className="nowrap">{site.exampleEarn}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
