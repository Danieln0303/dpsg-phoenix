import { useRef } from "react";
import svgPaths from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-sfos8k080k";
import imgPhxLogoTransparent1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/5174fb93f5743f00f1d99636a83091358458c025.png";

type HeaderProps = {
  onNavigate: (page: string) => void;
};

function Frame1() {
  return (
    <div className="absolute bottom-[106.75px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] items-start leading-[normal] left-[calc(50%+253px)] not-italic text-[16px] text-[rgba(251,249,237,0.5)] translate-x-[-50%] w-[197px]">
      <p className="aspect-[141/24] relative shrink-0 w-full">
        Anmeldeformular
      </p>
      <p className="aspect-[147/24] relative shrink-0 w-full">
        Lastschriftmandat
      </p>
      <p className="aspect-[185/24] relative shrink-0 w-full">
        Sommerlager Packliste
      </p>
    </div>
  );
}

function Phoenix() {
  return (
    <div
      className="absolute bottom-[100.36px] h-[123.642px] left-[calc(50%-0.27px)] translate-x-[-50%] w-[97.467px]"
      data-name="Phoenix"
    >
      <div className="absolute inset-[-0.4%_-0.51%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 99 125"
        >
          <g id="Phoenix">
            <path
              d={svgPaths.p4b5b3f0}
              fill="var(--fill-0, #E87816)"
              id="Vector"
              stroke="var(--stroke-4, #E87816)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.p76f6e00}
              fill="var(--fill-0, #E87816)"
              id="Vector_2"
              stroke="var(--stroke-4, #E87816)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.p1f583a00}
              fill="var(--fill-0, #E87816)"
              id="Vector_3"
              stroke="var(--stroke-4, #E87816)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.pe9ba680}
              fill="var(--fill-0, #E87816)"
              id="Vector_4"
              stroke="var(--stroke-4, #E87816)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.p2e353870}
              fill="var(--fill-0, #E87816)"
              id="Vector_5"
              stroke="var(--stroke-4, #E87816)"
              strokeMiterlimit="10"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bottom-[76px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[7px] items-start leading-[normal] left-[calc(50%-178.5px)] not-italic text-[16px] translate-x-[-50%] w-[129px]">
      <p className="h-[25px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[95px]">
        Rechtliches
      </p>
      <p className="relative shrink-0 text-[rgba(255,255,255,0.6)] text-nowrap">
        dpsg-berlin.de
      </p>
      <p className="h-[25px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[121px]">
        dpsg.de
      </p>
      <p className="h-[27px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[129px]">
        Jugend-netz.de
      </p>
    </div>
  );
}

function Footer() {
  return (
    <div
      className="absolute bottom-0 contents left-1/2 translate-x-[-50%]"
      data-name="footer"
    >
      <div
        className="absolute bg-[#4b231d] bottom-0 h-[292px] left-1/2 translate-x-[-50%] w-full"
        data-name="footer leiste"
      />
      <p className="absolute bottom-[228px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-263px)] not-italic text-[16px] text-nowrap text-white translate-y-[100%]">
        Seiten
      </p>
      <p className="absolute bottom-[228px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%+125px)] not-italic text-[16px] text-nowrap text-white translate-y-[100%]">
        Formulare
      </p>
      <Frame1 />
      <Phoenix />
      <Frame2 />
    </div>
  );
}

function Group1({
  onSectionClick,
}: {
  onSectionClick: (sectionId: string) => void;
}) {
  return (
    <div className="absolute contents left-[calc(50%-630px)] top-[203px]">
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-630px)] not-italic text-[#4b231d] text-[20px] text-left top-[210px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section1")}
      >
        <ol className="list-decimal" start="1">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Datenschutzerklärung</span>
          </li>
        </ol>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-628px)] not-italic text-[#4b231d] text-[20px] text-left top-[268px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section2")}
      >
        <ol className="list-decimal mb-0" start="2">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Verantwortliche/r</span>
          </li>
        </ol>
        <p className="leading-[99.57%]">&nbsp;</p>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-628px)] not-italic text-[#4b231d] text-[20px] text-left top-[328px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section3")}
      >
        <ol className="list-decimal" start="3">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Eure Betroffenenrechte</span>
          </li>
        </ol>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-628px)] not-italic text-[#4b231d] text-[20px] text-left top-[386px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section4")}
      >
        <ol className="list-decimal" start="4">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Kontaktanfragen</span>
          </li>
        </ol>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-630px)] not-italic text-[#4b231d] text-[20px] text-left top-[444px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section5")}
      >
        <ol className="list-decimal" start="5">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Links zu anderen Websites</span>
          </li>
        </ol>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-630px)] not-italic text-[#4b231d] text-[20px] text-left top-[532px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section6")}
      >
        <ol className="list-decimal" start="6">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">
              Rein informatorischer Besuch unserer Website
            </span>
          </li>
        </ol>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-628px)] not-italic text-[#4b231d] text-[20px] text-left top-[620px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section7")}
      >
        <ol className="list-decimal" start="7">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Hoster</span>
          </li>
        </ol>
      </button>
      <button
        className="absolute block cursor-pointer font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-630px)] not-italic text-[#4b231d] text-[20px] text-left top-[678px] w-[274px] hover:opacity-70 transition-opacity"
        onClick={() => onSectionClick("section8")}
      >
        <ol className="list-decimal" start="8">
          <li className="ms-[30px]">
            <span className="leading-[99.57%]">Impressum</span>
          </li>
        </ol>
      </button>
      <div
        className="absolute flex h-[500px] items-center justify-center left-[calc(50%-285px)] top-[203px] w-px"
        style={
          {
            "--transform-inner-width": "0",
            "--transform-inner-height": "0",
          } as React.CSSProperties
        }
      >
        <div className="flex-none rotate-[90deg]">
          <div className="h-px relative w-[500px]">
            <div className="absolute inset-[-100%_0]">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 500 3"
              >
                <path
                  d={svgPaths.p493d0c0}
                  id="Line 5"
                  stroke="var(--stroke-0, #4B231D)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute contents left-[calc(50%-647px)] top-[7px] z-50">
      <div
        className="absolute h-[49.763px] left-[calc(50%-647px)] top-[12.8px] w-[40.522px] cursor-pointer z-50"
        data-name="Phx_Logo_transparent 1"
        onClick={() => onNavigate("home")}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgPhxLogoTransparent1}
        />
      </div>
      <div
        className="absolute flex flex-col font-['Poppins:Bold',sans-serif] h-[61.285px] justify-center leading-[0] left-[calc(50%-596.48px)] not-italic text-[#4b231d] text-[24px] top-[37.64px] translate-y-[-50%] w-[190.481px] cursor-pointer z-50"
        onClick={() => onNavigate("home")}
      >
        <p className="leading-[32px]">DPSG-Phoenix</p>
      </div>
    </div>
  );
}

function Frame({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute content-stretch flex font-['Poppins:SemiBold',sans-serif] gap-[25px] items-center justify-end leading-[58px] left-[calc(50%+166px)] not-italic text-[#4b231d] text-[16px] text-nowrap top-[9px] z-50">
      <p
        className="relative shrink-0 cursor-pointer hover:opacity-70 transition-opacity"
        onClick={() => onNavigate("about")}
      >
        Wer wir sind
      </p>
      <p
        className="relative shrink-0 cursor-pointer hover:opacity-70 transition-opacity"
        onClick={() => onNavigate("groups")}
      >
        Unsere Gruppen
      </p>
      <p
        className="relative shrink-0 cursor-pointer hover:opacity-70 transition-opacity"
        onClick={() => onNavigate("adventures")}
      >
        Unsere Abenteuer
      </p>
    </div>
  );
}

function Header({ onNavigate }: HeaderProps) {
  return (
    <div className="absolute contents left-0 top-0" data-name="Header">
      <div className="absolute bg-[#faf4e1] h-[75px] left-0 top-0 w-full z-50" />
      <Group onNavigate={onNavigate} />
      <Frame onNavigate={onNavigate} />
      <div className="absolute h-0 left-0 top-[75px] w-full z-50">
        <div className="absolute inset-[-0.5px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1440 1"
          >
            <line
              id="Line 6"
              stroke="var(--stroke-0, #4B231D)"
              strokeWidth="0.5"
              x2="1440"
              y1="0.25"
              y2="0.25"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Impressum({ onNavigate }: HeaderProps) {
  const section1Ref = useRef<HTMLParagraphElement>(null);
  const section2Ref = useRef<HTMLParagraphElement>(null);
  const section3Ref = useRef<HTMLParagraphElement>(null);
  const section4Ref = useRef<HTMLParagraphElement>(null);
  const section5Ref = useRef<HTMLParagraphElement>(null);
  const section6Ref = useRef<HTMLParagraphElement>(null);
  const section7Ref = useRef<HTMLParagraphElement>(null);
  const section8Ref = useRef<HTMLParagraphElement>(null);

  const scrollToSection = (sectionId: string) => {
    const refs: { [key: string]: React.RefObject<HTMLParagraphElement> } = {
      section1: section1Ref,
      section2: section2Ref,
      section3: section3Ref,
      section4: section4Ref,
      section5: section5Ref,
      section6: section6Ref,
      section7: section7Ref,
      section8: section8Ref,
    };

    const ref = refs[sectionId];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="bg-[#faf4e1] relative w-full min-h-[3483px] overflow-x-hidden"
      data-name="Impressum v2"
    >
      <Group1 onSectionClick={scrollToSection} />
      <Header onNavigate={onNavigate} />
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-180px)] not-italic text-[#4b231d] text-[0px] top-[203px] w-[761px]">
        <p
          ref={section1Ref}
          className="font-['Poppins:Bold',sans-serif] mb-0 text-[20px]"
        >
          1. Datenschutzerklärung
        </p>
        <p className="mb-0 text-[20px]">&nbsp;</p>
        <p className="mb-0 text-[16px]">{`Diese Datenschutzerklärung unterrichtet dich gemäß Art. 13 DS-GVO analog dazu § 15 KDG über Art und Weise und die Hintergründe der Verarbeitung deiner personenbezogenen Daten über die Website [www.dpsg-phoenix.de](https://www.dpsg-phoenix.de) (nachfolgend „Website") und über die dir zustehenden Rechte.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen. Als identifizierbar gilt eine natürliche Person, die direkt oder indirekt, insbesondere mittels Zuordnung zu einer Kennung wie einem Namen, zu einer Kennnummer, zu Standortdaten, zu einer Online-Kennung oder zu einem oder mehreren besonderen Merkmalen identifiziert werden kann, die Ausdruck der physischen, physiologischen, genetischen, psychischen, wirtschaftlichen, kulturellen oder sozialen Identität dieser Person sind.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Dazu gehören also nicht nur dein Name, deine E-Mail-Adresse oder deine Kontaktdaten, sondern z. B. auch die IP-Adresse, über die du ggf. rein informatorisch unsere Website besuchst. `}</p>
        <p className="mb-0 text-[16px]">&nbsp;</p>
        <p ref={section2Ref} className="mb-0 text-[20px]">
          {" "}
          <span className="font-['Poppins:Bold',sans-serif] not-italic">
            2. Verantwortliche/r
          </span>
        </p>
        <p className="mb-0 text-[20px]">&nbsp;</p>
        <p className="mb-0 text-[16px]">{`Verantwortliche gemäß Art. 4 Nr. 7 DS-GVO bzw. § 4 Nr. 9 KDG ist: `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`DPSG Stamm Phoenix `}</p>
        <p className="mb-0 text-[16px]">{`Johann-Georg-Straße 8, 10709 Berlin   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Vertretungsberechtigt ist der Vereinsvorstand:   `}</p>
        <p className="mb-0 text-[16px]">{`Christopher Vogelsang, Sebastian Mund   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Kontakt: [vorstand@dpsg-phoenix.de](mailto:vorstand@dpsg-phoenix.de) `}</p>
        <p className="mb-0 text-[16px]">&nbsp;</p>
        <p className="mb-0 text-[16px]"> </p>
        <p
          ref={section3Ref}
          className="font-['Poppins:Bold',sans-serif] mb-0 text-[20px]"
        >
          3. Eure Betroffenenrechte
        </p>
        <p className="mb-0 text-[16px]">&nbsp;</p>
        <p className="mb-0 text-[16px]">{` Ihr habt nach der DS-GVO und dem KDG (§§ 17 ff. KDG) folgende Rechte hinsichtlich der euch betreffenden personenbezogenen Daten: `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`- Recht auf Auskunft   `}</p>
        <p className="mb-0 text-[16px]">{`- Recht auf Berichtigung   `}</p>
        <p className="mb-0 text-[16px]">{`- Recht auf Löschung   `}</p>
        <p className="mb-0 text-[16px]">{`- Recht auf Einschränkung der Verarbeitung   `}</p>
        <p className="mb-0 text-[16px]">{`- Recht auf Widerspruch gegen die Verarbeitung   `}</p>
        <p className="mb-0 text-[16px]">{`- Recht auf Datenübertragbarkeit   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Du hast zudem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde bzw. der Datenschutzaufsicht (§§ 42 ff. KDG) über die Verarbeitung deiner personenbezogenen Daten zu beschweren. `}</p>
        <p className="mb-0 text-[20px]"> </p>
        <p className="mb-0 text-[20px]"> </p>
        <p
          ref={section4Ref}
          className="font-['Poppins:Bold',sans-serif] mb-0 text-[20px]"
        >
          4. Kontaktanfragen
        </p>
        <p className="mb-0 text-[20px]"> </p>
        <p className="mb-0 text-[16px]">{`Bei Anfragen über unsere dir zur Verfügung gestellte E-Mail-Adresse verarbeiten wir die von dir freiwillig übermittelten personenbezogenen Daten ausschließlich dazu, deine Anfrage zu bearbeiten, zu beantworten oder mit dir in Verbindung zu treten.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Die in diesem Zusammenhang anfallenden Daten werden nach abschließender Beantwortung gelöscht, sofern keine gesetzlichen oder sonstigen Aufbewahrungspflichten bestehen.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Rechtsgrundlage für diese Verarbeitung ist Art. 6 Abs. 1 lit. b DS-GVO bzw. § 6 Abs. 1 lit. c KDG. `}</p>
        <p className="mb-0 text-[20px]">&nbsp;</p>
        <p
          ref={section5Ref}
          className="font-['Poppins:Bold',sans-serif] mb-0 text-[20px]"
        >
          5. Links zu anderen Websites
        </p>
        <p className="mb-0 text-[16px]">&nbsp;</p>
        <p className="mb-0 text-[16px]">{`Unsere Website kann Links zu anderen Websites enthalten, einschließlich deren Datenschutzerklärungen und Datenschutzrichtlinien.   `}</p>
        <p className="mb-0 text-[16px]">{`Wir übernehmen keine Haftung oder Verantwortung für diese, nicht im Zusammenhang mit unserer Website stehenden, Erklärungen und Richtlinien. `}</p>
        <p className="mb-0 text-[20px]">&nbsp;</p>
        <p
          ref={section6Ref}
          className="font-['Poppins:Bold',sans-serif] mb-0 text-[20px]"
        >
          6. Rein informatorischer Besuch unserer Website
        </p>
        <p className="mb-0 text-[20px]"> </p>
        <p className="mb-0 text-[16px]">{`Bei einem informatorischen Besuch unserer Website erfassen wir automatisiert folgende Daten und Informationen vom Computersystem des aufrufenden Rechners: `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`- IP-Adresse   `}</p>
        <p className="mb-0 text-[16px]">{`- Datum und Uhrzeit der Anfrage   `}</p>
        <p className="mb-0 text-[16px]">{`- Zeitzonendifferenz zur Greenwich Mean Time (GMT)   `}</p>
        <p className="mb-0 text-[16px]">{`- Inhalt der Anforderung (konkrete Seite)   `}</p>
        <p className="mb-0 text-[16px]">{`- Zugriffsstatus/HTTP-Statuscode   `}</p>
        <p className="mb-0 text-[16px]">{`- jeweils übertragene Datenmenge   `}</p>
        <p className="mb-0 text-[16px]">{`- Website, von der die Anforderung kommt   `}</p>
        <p className="mb-0 text-[16px]">{`- Browser   `}</p>
        <p className="mb-0 text-[16px]">{`- Betriebssystem und dessen Oberfläche   `}</p>
        <p className="mb-0 text-[16px]">{`- Sprache und Version der Browsersoftware   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Diese Daten werden ebenfalls in den Logfiles unseres Systems gespeichert. Eine Speicherung dieser Daten zusammen mit anderen personenbezogenen Daten findet nicht statt.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Die Verarbeitung dient dem Zweck, die Auslieferung der Website an den Rechner des Nutzers zu ermöglichen, die Funktionsfähigkeit sicherzustellen, die Website zu optimieren und die Sicherheit unserer IT-Systeme zu gewährleisten.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Rechtsgrundlage für die Datenverarbeitung ist Art. 6 Abs. 1 S. 1 lit. f DS-GVO bzw. § 6 Abs. 1 lit. g KDG.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Die Daten werden gelöscht, sobald sie für die Erreichung des Zwecks ihrer Erhebung nicht mehr erforderlich sind:   `}</p>
        <p className="mb-0 text-[16px]">{`- Sitzungsdaten: nach Beendigung der Sitzung   `}</p>
        <p className="mb-0 text-[16px]">{`- Logfiles: spätestens nach sieben Tagen oder nach erfolgter Anonymisierung   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Die Erfassung der Daten ist für den Betrieb der Website zwingend erforderlich.   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Im Übrigen erheben wir personenbezogene Daten nur, wenn du uns diese freiwillig zur Verfügung stellst, z. B. bei der Eröffnung eines Benutzerkontos, der Registrierung für einen Newsletter oder einer Kontaktanfrage. Du kannst die Website auch ohne Preisgabe personenbezogener Daten besuchen, allerdings können bestimmte Funktionen eingeschränkt sein. `}</p>
        <p className="mb-0 text-[20px]"> </p>
        <p
          ref={section7Ref}
          className="font-['Poppins:Bold',sans-serif] mb-0 text-[20px]"
        >
          7. Hoster
        </p>
        <p className="mb-0 text-[20px]"> </p>
        <p className="mb-0 text-[16px]">{`Diese Website wird gehostet beim Jugendnetz Berlin   `}</p>
        <p className="mb-0 text-[16px]">{`([www.jugendnetz-berlin.de](https://www.jugendnetz-berlin.de)).   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`In diesem Zusammenhang sind die oben genannten Daten auch unserem Hoster zugänglich, um die Abwicklung von Website-Anfragen sicherzustellen. `}</p>
        <p className="mb-0 text-[20px]"> </p>
        <p ref={section8Ref} className="mb-0 text-[20px]">
          {" "}
          <span className="font-['Poppins:Bold',sans-serif] not-italic">
            8. Impressum
          </span>
        </p>
        <p className="mb-0 text-[20px]"> </p>
        <p className="mb-0 text-[16px]">{`DPSG Stamm Phoenix   `}</p>
        <p className="mb-0 text-[16px]">{`Johann-Georg-Straße 8, 10709 Berlin   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="mb-0 text-[16px]">{`Vertretungsberechtigt ist der Vereinsvorstand:   `}</p>
        <p className="mb-0 text-[16px]">{`Christopher Vogelsang, Sebastian Mund   `}</p>
        <p className="mb-0 text-[16px]"> </p>
        <p className="text-[16px]">{`Kontakt: [vorstand@dpsg-phoenix.de](mailto:vorstand@dpsg-phoenix.de) `}</p>
      </div>
      <Footer />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[210px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[675px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[999px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[1425px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[1707px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[1887px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[2817px]" />
      <div className="absolute bg-[#faf4e1] left-[calc(50%-296px)] size-[18px] top-[3027px]" />
    </div>
  );
}
