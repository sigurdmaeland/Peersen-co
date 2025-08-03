import React from "react";
import "./references.css"; // Husk å ha denne filen

export default function References() {
  const logos = [
    "rlentreprenor.png",
    "backe_logo.png",
    "alexanderson.png",
    "steenogstrom.png",
    "allum.png",
    "aquarama.png",
    "revelop.png",
  ];

  // Dobler listen for sømløs looping
  const loopedLogos = [...logos, ...logos];

  return (
    <section className="references-section">
      <div className="references-text">
        <h2>Vi er stolte av våre referanser</h2>
        <p>
           Våre referanseprosjekter speiler tilliten kundene har vist oss innen arbeid i høyden. Her ser du noen av samarbeidspartnerne som har valgt Alt i Høyde for sikre, effektive og profesjonelle løsninger på krevende oppdrag.
        </p>
      </div>

      <div className="logos-wrapper">
        <div className="logos-track">
          {loopedLogos.map((logo, index) => (
            <div className="logo-item" key={index}>
              <img src={logo} alt={`Referanse ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
