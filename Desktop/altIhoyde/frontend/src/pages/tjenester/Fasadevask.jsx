import React from 'react';
import '../css/Tjenester.css';

const Fasadevask = () => {
  return (
    <>
      <section className="hero-section" style={{ backgroundImage: `url('/logo.png')` }}>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">FASADEVASK</h1>
            <p className="hero-text">
              En ren fasade gir et godt inntrykk og forlenger levetiden på bygget. Vi tilbyr profesjonell fasadevask for alle typer bygg og overflater – effektivt, trygt og med fokus på kvalitet.
            </p>
            <a href="/kontakt" className="hero-button">FÅ TILBUD I DAG</a>
          </div>
        </div>
      </section>

      <div className="fakta-seksjon">
  <h2 className="fakta-heading">Hvorfor er fasadevask viktig?</h2>
  <div className="fakta-grid">
    <div className="fakta-kort">
      <div className="fakta-ikon">
        {/* Sparkles for godt førsteinntrykk */}
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#00333c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v2"/>
          <path d="M12 19v2"/>
          <path d="M5.22 5.22l1.42 1.42"/>
          <path d="M17.36 17.36l1.42 1.42"/>
          <path d="M2 12h2"/>
          <path d="M20 12h2"/>
          <path d="M5.22 18.78l1.42-1.42"/>
          <path d="M17.36 6.64l1.42-1.42"/>
          <circle cx="12" cy="12" r="5"/>
        </svg>
      </div>
      <h3>Godt førsteinntrykk</h3>
      <p>En av hovedfordelene med å vaske fasader er at bygningens utseende ser ren og pen ut.</p>
    </div>
    <div className="fakta-kort">
      <div className="fakta-ikon">
        {/* Shield/check for vedlikehold */}
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#00333c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      </div>
      <h3>Forebyggende vedlikehold</h3>
      <p>Regelmessig rengjøring av bygningens fasade kan også bidra til å forhindre slitasjer og skader på bygget.</p>
    </div>
    <div className="fakta-kort">
      <div className="fakta-ikon">
        {/* Coins for eiendomsverdi */}
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#00333c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="7" rx="8" ry="3"/>
          <path d="M4 7v7c0 1.66 3.58 3 8 3s8-1.34 8-3V7"/>
          <path d="M4 14v3c0 1.66 3.58 3 8 3s8-1.34 8-3v-3"/>
        </svg>
      </div>
      <h3>Eiendomsverdi</h3>
      <p>Et godt vedlikeholdt bygg med ren fasade opprettholder eiendommens verdi.</p>
    </div>
    <div className="fakta-kort">
      <div className="fakta-ikon">
        {/* Users for holdninger */}
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#00333c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      </div>
      <h3>Holdninger</h3>
      <p>En skitten bygningsfasade kan påvirke hvordan du og de rundt deg behandler resten av bygget.</p>
    </div>
  </div>
</div>

<div className="tjeneste-info-seksjon">
  <div className="tjeneste-info-grid">
    <div className="tjeneste-info-bilde">
      <img src="./bildekarusell2.png" alt="Fasadevask utføres" />
    </div>
    <div className="tjeneste-info-innhold">
      <h2>Hvordan utfører vi fasadevask?</h2>
      <ul>
        <li>Skånsomme og effektive metoder tilpasset overflaten</li>
        <li>Bruk av miljøvennlige rengjøringsmidler</li>
        <li>Sikkerhet for både bygg og omgivelser</li>
        <li>Erfarne fagfolk med riktig utstyr</li>
      </ul>
      <a href="/kontakt" className="tjeneste-info-btn">Kontakt oss for gratis befaring</a>
    </div>
  </div>
</div>

    </>
  );
};

export default Fasadevask;
