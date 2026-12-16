import { Sparkle } from "./ui";

const reasons = [
  "Arte criada pra uma pessoa só",
  "Coleção nova todo mês",
  "Vende pra pessoas e empresas",
];

export function PorQue() {
  return (
    <section className="why">
      <div className="container">
        <div className="why__text">
          <h2 className="why__title">
            Você não vende caneca. Vende o presente que <em>ninguém mais tem</em>.
          </h2>
          <ul className="why__list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {reasons.map((r) => (
              <li className="why__item" key={r}>
                <Sparkle size={26} color="#17c3b2" className="" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="compare" aria-hidden="true">
          <div className="compare__card compare__card--plain">
            <div className="mug" style={{ width: 120, height: 140 }}>
              <div
                className="mug__body"
                style={{
                  width: 100,
                  height: 140,
                  borderRadius: "6px 6px 20px 20px",
                  background: "#EDEBE6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  fontSize: 12,
                  color: "#6E6B64",
                  padding: 10,
                }}
              >
                Feliz Aniversário
              </div>
              <div
                className="mug__handle"
                style={{
                  right: 0,
                  top: 32,
                  width: 40,
                  height: 58,
                  borderWidth: 10,
                  borderColor: "#EDEBE6",
                  borderRadius: "0 28px 28px 0",
                }}
              />
            </div>
            <div className="compare__label" style={{ color: "#B8B3A8" }}>
              a de esquina
            </div>
          </div>

          <div className="compare__card compare__card--ours">
            <div className="compare__badge">EXCLUSIVA</div>
            <div className="mug" style={{ width: 146, height: 170 }}>
              <div
                className="mug__body"
                style={{ width: 122, height: 170, background: "#fef9ef" }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: 86,
                    height: 86,
                    borderRadius: "50%",
                    background: "#17c3b2",
                    left: -22,
                    top: 90,
                  }}
                />
                <div
                  className="hand"
                  style={{
                    position: "absolute",
                    left: 16,
                    top: 16,
                    fontSize: 66,
                    lineHeight: 1,
                    color: "#00348f",
                  }}
                >
                  <span style={{ color: "#ff8d0b" }}>!</span>C
                </div>
                <div
                  className="mono"
                  style={{
                    position: "absolute",
                    right: 12,
                    bottom: 14,
                    fontSize: 14,
                    color: "#00348f",
                  }}
                >
                  só sua
                </div>
              </div>
              <div
                className="mug__handle"
                style={{
                  right: 0,
                  top: 38,
                  width: 48,
                  height: 70,
                  borderWidth: 12,
                  borderColor: "#fef9ef",
                  borderRadius: "0 34px 34px 0",
                }}
              />
            </div>
            <div className="compare__label" style={{ color: "#D6E0F5" }}>
              a da !Creative
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
