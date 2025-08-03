import React, { useState } from 'react';
import References from "../components/layout/references";
import './css/OmOss.css';

const timeline = [
  { date: "September 2012", title: "Grunnleggelse", text: "Alt i Høyde ble grunnlagt i Kristiansand den 14. september 2012. Alt i Høyde ble grunnlagt i Kristiansand den 14. september 2012. Alt i Høyde ble grunnlagt i Kristiansand den 14. september 2012. Alt i Høyde ble grunnlagt i Kristiansand den 14. september 2012.Alt i Høyde ble grunnlagt i Kristiansand den 14. september 2012.Alt i Høyde ble grunnlagt i Kristiansand den 14. september 2012. " },
  { date: "September 2013", title: "Vekstfase", text: "Utvidet team og tok på oss større høydeprosjekter." },
  { date: "Januar 2015", title: "Shop Protection", text: "Lorem ipsum dolor sit amet, Shop Protection-lansering." },
  { date: "August 2016", title: "Nye tjenester", text: "Vi introduserte nye tjenester innen industriklatring." },
  { date: "April 2018", title: "Større prosjekter", text: "Alt i Høyde begynte å lede store bygg- og vedlikeholdsprosjekter." },
  { date: "August 2019", title: "Bærekraftfokus", text: "Fokus på bærekraftige løsninger og grønne høydeprosjekter." },
  { date: "Mai 2021", title: "Digitalisering", text: "Digital arbeidsflyt og nye sikkerhetssystemer ble implementert." },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 640);
  React.useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return isMobile;
}

const carouselImages = [
  '/logo.png',
  '/bildekarusell1.png',
  '/bildekarusell2.png',
  '/bildekarusell3.png',
  '/bildekarusell4.png',
];

const OmOss = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const isMobile = useIsMobile();

  const nextImage = () => {
    setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCarouselIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <>
      {/* Bildekarusell med overlegg */}
      <div className="carousel">
        <img src={carouselImages[carouselIndex]} alt={`Bilde ${carouselIndex + 1}`} className="carousel-img" />

        {/* Flyttet overlegg hit */}
        <div className="omoss-overlay">
          <h1>OM OSS</h1>
          <p>En hyggelig og profesjonell samarbeidspartner i høyden</p>
          <a href="/kontakt" className="omoss-btn">Kontakt ›</a>
        </div>

        <div className="carousel-nav">
          <button className="carousel-arrow" onClick={prevImage}>‹</button>
          <div className="carousel-dots">
            {carouselImages.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === carouselIndex ? 'active' : ''}`}
                onClick={() => setCarouselIndex(i)}
              />
            ))}
          </div>
          <button className="carousel-arrow" onClick={nextImage}>›</button>
        </div>
      </div>



      {/* Om oss seksjon */}
      <section className="about-centered-section">
        <div className="about-centered-content">
          <h2>Velkommen til Alt I Høyde, din partner for sikkert arbeid i høyden.</h2>
          <p>
            Vi leverer effektive byggeløsninger, inkludert håndverkertjenester og vedlikeholdsarbeid i tau. Vårt erfarne team sikrer trygge arbeidsforhold og pålitelige resultater, noe som reduserer behovet for lifter og stillaser.
          </p>
          <p>
            Arbeid i tau er sikrere og mer effektivt, spesielt langs veier og motorveier, da det reduserer behovet for veistengninger og minimerer ulykker, samtidig som det opprettholder normal trafikkflyt og reduserer forstyrrelser i nærområder.
          </p>
          <p>
            Vårt erfarne team har en dokumentert historie med suksess, nødvendige sertifiseringer, og gode referanser som beviser vår ekspertise og pålitelighet.
          </p>
        </div>
      </section>

      {/* Historie */}
      <section className="history-section">
        <div className="history-content">
          <div className="history-text">
            <h3>Vår historie</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque euismod, urna eu tincidunt consectetur, nisi nisl aliquam enim, eget facilisis quam felis id mauris. Suspendisse potenti. Etiam euismod, urna eu tincidunt consectetur, nisi nisl aliquam enim.
            </p>
          </div>
          <div className="history-image">
            <img src="/bildekarusell2.png" alt="Historiebilde" />
          </div>
        </div>
      </section>



      <section className="timeline">
        <h2 className="timeline-title">TIDSLINJE ALT I HØYDES HISTORIE</h2>
        {isMobile ? (
          <div className="timeline-mobile-nav">
            <div className="timeline-item active">
              <div className="dot" />
              <div className="info">
                <div className="date">{timeline[activeIndex].date}</div>
                <div className="title">{timeline[activeIndex].title}</div>
              </div>
            </div>
            <div className="timeline-mobile-buttons">
              <button
                onClick={() => setActiveIndex(i => Math.max(i - 1, 0))}
                disabled={activeIndex === 0}
                className="timeline-nav-btn"
                aria-label="Forrige"
              >
                ←
              </button>
              <button
                onClick={() => setActiveIndex(i => Math.min(i + 1, timeline.length - 1))}
                disabled={activeIndex === timeline.length - 1}
                className="timeline-nav-btn"
                aria-label="Neste"
              >
                →
              </button>
            </div>
          </div>
        ) : (
          <div className="timeline-container">
            {timeline.map((item, idx) => (
              <div
                key={idx}
                className={`timeline-item ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                tabIndex={0}
                onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setActiveIndex(idx)}
                aria-current={activeIndex === idx ? 'step' : undefined}
              >
                <div className="dot" />
                <div className="info">
                  <div className="date">{item.date}</div>
                  <div className="title">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="timeline-details">
          <h3>{timeline[activeIndex].title}</h3>
          <p>{timeline[activeIndex].text}</p>
        </div>
      </section>


      {/* Vår visjon */}
      <section className="vision-modern">
        <div className="vision-modern-bg" />
        <div className="vision-modern-inner">
          <div className="vision-modern-img-wrap center" style={{ marginBottom: 36 }}>
            <img src="/bildekarusell1.png" alt="Visjon" className="vision-modern-img" />
          </div>
          <div className="vision-modern-text" style={{ textAlign: "center" }}>
            <h2 className="vision-modern-title">Vår visjon</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum, urna eu tincidunt consectetur, nisi nisl aliquam enim, eget facilisis quam felis id mauris. Suspendisse potenti. Etiam euismod, urna eu tincidunt consectetur, nisi nisl aliquam enim.
            </p>
            <p>
              Pellentesque euismod, urna eu tincidunt consectetur, nisi nisl aliquam enim, eget facilisis quam felis id mauris. Vår visjon er å være ledende innen sikre og innovative løsninger i høyden, og alltid sette sikkerhet og kvalitet først.
            </p>
          </div>
          <div className="vision-modern-bottom vision-modern-bottom-row">
            <div className="vision-modern-img-wrap quote-img">
              <img src="/bildekarusell4.png" alt="Visjon 3" className="vision-modern-img" />
            </div>
            <div className="vision-modern-quote">
              <p>
                "Vi tror på bærekraft, utvikling og et trygt arbeidsmiljø for alle våre ansatte og samarbeidspartnere. Sammen bygger vi fremtidens høydeprosjekter."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Veien videre */}
      <section className="veien-videre-section">
        <div className="veien-videre-inner">
          <div className="veien-videre-text">
            <h2>Veien videre</h2>
            <p>
              Vi ser fremover med entusiasme og ambisjoner. Alt i Høyde skal fortsette å levere trygge, innovative og bærekraftige løsninger i høyden – alltid med kunden og kvalitet i fokus.
            </p>
            <p>
              Sammen med våre dyktige ansatte og solide samarbeidspartnere skal vi gripe nye muligheter, utvikle oss videre og bidra til et tryggere og mer effektivt arbeidsliv i høyden.
            </p>
          </div>
          <div className="veien-videre-image">
            <img src="/bildekarusell3.png" alt="Veien videre" />
          </div>
        </div>
      </section>

      {/* Referanser */}
      <References />


    </>
  );
};

export default OmOss;
