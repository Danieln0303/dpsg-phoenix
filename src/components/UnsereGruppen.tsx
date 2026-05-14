import svgPaths from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-e9ffztp4tz";
import svgPathsPhoenix from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-6vv469uzwg";
import imgWhatsAppImage20251023At07542558E701032 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/d7cef4297b572f183d6fa303b0c12989c9da59b5.png";
import imgDsc502 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/15b2424ee2a63a4684f33a828d861183bbbfdb53.png";
import imgWhatsAppImage20251023At0754243B93Df582 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/a0d590e82b649763bc477a9c6c8abe1545318a1e.png";
import imgWhatsAppImage20251023At0754220491A4Ac2 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/5556b24e8df09536a15db881b466deb80bd510db.png";
import imgPhxLogoTransparent1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/5174fb93f5743f00f1d99636a83091358458c025.png";
import imgWhatsAppImage20251023At075425Fb12699E1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/d579280f18d932ef5af309af775d22c7b63f1ccb.png";
import imgImage5 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/57409b2091f4079a37335871134cbff02bf8b509.png";
import imgImage8 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/93c5798398356cacf5ca8577fe60e89ae7e4c966.png";
import imgImage7 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/a45661cd0aa6621a200399cbe91328ffa4666f2b.png";
import {
  imgWhatsAppImage20251023At07542558E701031,
  imgDsc000501,
  imgWhatsAppImage20251023At0754243B93Df581,
  imgDsc503,
  imgWhatsAppImage20251023At0754220491A4Ac1,
} from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-z2jxx";

type HeaderProps = {
  onNavigate: (page: string) => void;
};

type GroupDescriptionProps = {
  text: string;
  text1: string;
  text2: string;
  additionalClassNames?: string;
};

function GroupDescription({
  text,
  text1,
  text2,
  additionalClassNames = "",
}: GroupDescriptionProps) {
  return (
    <div
      className={`absolute font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#4b231d] text-[18px] ${additionalClassNames}`}
    >
      <p className="mb-0">{text}</p>
      <p>
        <br aria-hidden="true" />
        {text1}
        <br aria-hidden="true" />
        {text2}
      </p>
    </div>
  );
}

function MaskGroup() {
  return (
    <div
      className="absolute contents left-[calc(50%-537px)] top-[981px]"
      data-name="Mask group"
    >
      <div
        className="absolute h-[499.301px] left-[calc(50%-550.46px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[13.462px_104.021px] mask-size-[350px_350px] top-[876.98px] w-[374.475px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.25_58e70103 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At07542558E701031}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgWhatsAppImage20251023At07542558E701032}
        />
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div
      className="absolute contents left-[calc(50%+188px)] top-[1615px]"
      data-name="Mask group"
    >
      <div
        className="absolute h-[352.456px] left-[calc(50%+108px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[80px_-7px] mask-size-[350px_350px] top-[1622px] w-[470.095px]"
        data-name="DSC00050 1"
        style={{ maskImage: `url('${imgDsc000501}')` }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgDsc502}
        />
      </div>
    </div>
  );
}

function MaskGroup2() {
  return (
    <div
      className="absolute contents left-[calc(50%-537px)] top-[2240px]"
      data-name="Mask group"
    >
      <div
        className="absolute h-[346px] left-[calc(50%-499.37px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[52.367px_0px] mask-size-[346px_346px] top-[2240px] w-[461.333px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.24_3b93df58 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At0754243B93Df581}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgWhatsAppImage20251023At0754243B93Df582}
        />
      </div>
    </div>
  );
}

function MaskGroup3() {
  return (
    <div
      className="absolute contents left-[calc(50%+198px)] top-[209px]"
      data-name="Mask group"
    >
      <div
        className="absolute h-[397.261px] left-[calc(50%+92.42px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[105.575px_2.63px] mask-size-[397px_392px] top-[206.37px] w-[529.853px]"
        data-name="DSC00050 1"
        style={{ maskImage: `url('${imgDsc503}')` }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgDsc502}
        />
      </div>
    </div>
  );
}

function MaskGroup4() {
  return (
    <div
      className="absolute contents left-[calc(50%+150px)] top-[541px]"
      data-name="Mask group"
    >
      <div
        className="absolute h-[476px] left-[calc(50%+126px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[24px_170px] mask-size-[263px_256px] top-[371px] w-[334px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.22_0491a4ac 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At0754220491A4Ac1}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgWhatsAppImage20251023At0754220491A4Ac2}
        />
      </div>
    </div>
  );
}

function Tree1NatureTreePlantPineTrianglePark() {
  return (
    <div
      className="absolute inset-[4.17%_12.85%_6.25%_12.85%]"
      data-name="tree-1--nature-tree-plant-pine-triangle-park"
    >
      <div className="absolute inset-[-3.49%_-4.21%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 39 46"
        >
          <g id="tree-1--nature-tree-plant-pine-triangle-park">
            <path
              d="M10.3344 44.5H28.3344"
              id="Vector 8"
              stroke="var(--stroke-0, black)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p28a41d00}
              id="Union"
              stroke="var(--stroke-0, black)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
            <path
              d={svgPaths.p1675bc00}
              id="Subtract"
              stroke="var(--stroke-0, black)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Tree1StreamlinePlump() {
  return (
    <div
      className="absolute left-[calc(50%+193px)] overflow-clip size-[48px] top-[2240px]"
      data-name="Tree-1--Streamline-Plump"
    >
      <Tree1NatureTreePlantPineTrianglePark />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bottom-[103.3px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] items-start leading-[normal] left-[calc(50%+253px)] not-italic text-[18px] text-[rgba(251,249,237,0.5)] translate-x-[-50%] w-[197px]">
      <p className="aspect-[141/24] relative shrink-0 w-full">
        Anmeldeformular
      </p>
      <p className="aspect-[147/24] relative shrink-0 w-full">
        Lastschriftmandat
      </p>
      <p className="h-[28px] relative shrink-0 w-[212px]">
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
              d={svgPathsPhoenix.p4b5b3f0}
              fill="var(--fill-0, #FFA352)"
              id="Vector"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPathsPhoenix.p17c80c00}
              fill="var(--fill-0, #FFA352)"
              id="Vector_2"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPathsPhoenix.p1f583a00}
              fill="var(--fill-0, #FFA352)"
              id="Vector_3"
              stroke="var(--fill-0, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPathsPhoenix.pe9ba680}
              fill="var(--fill-0, #FFA352)"
              id="Vector_4"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPathsPhoenix.p2e353870}
              fill="var(--fill-0, #FFA352)"
              id="Vector_5"
              stroke="var(--stroke-4, #FFA352)"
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
    <div className="absolute bottom-[67px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[7px] items-start leading-[normal] left-[calc(50%-178.5px)] not-italic text-[18px] translate-x-[-50%] w-[171px]">
      <p className="h-[27px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[105px]">
        Rechtliches
      </p>
      <p className="relative shrink-0 text-[rgba(255,255,255,0.6)] text-nowrap">
        dpsg-berlin.de
      </p>
      <p className="h-[25px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[121px]">
        dpsg.de
      </p>
      <p className="h-[31px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[152px]">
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
      <p className="absolute bottom-[228px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-263px)] not-italic text-[18px] text-nowrap text-white translate-y-[100%]">
        Seiten
      </p>
      <p className="absolute bottom-[228px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%+125px)] not-italic text-[18px] text-nowrap text-white translate-y-[100%]">
        Formulare
      </p>
      <Frame1 />
      <Phoenix />
      <Frame2 />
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
              stroke="var(--stroke-0, black)"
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

export default function UnsereGruppen({ onNavigate }: HeaderProps) {
  return (
    <div
      className="bg-[#faf4e1] relative w-full min-h-[3483px] overflow-x-hidden"
      data-name="Unsere Gruppen v2"
    >
      <Header onNavigate={onNavigate} />
      <div className="absolute bg-[#548757] h-[841px] left-0 opacity-90 top-0 w-full" />
      <div className="absolute bg-[#f6efd6] h-[1779px] left-0 top-[1704px] w-full" />
      <div className="absolute bg-[#548757] h-[629px] left-0 opacity-30 top-[1471px] w-full" />
      <div className="absolute bg-[#548757] h-[490px] left-0 opacity-30 top-[2700px] w-full" />

      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-537px)] not-italic text-[#faf4e1] text-[48px] top-[209px] w-[407px]">
        Unsere Gruppen
      </p>

      <div className="absolute font-['Poppins:Bold',sans-serif] leading-[0] left-[calc(50%-537px)] not-italic text-[#4b231d] text-[0px] top-[309px] w-[628px]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[normal] mb-0 text-[20px]">
          <span>{`Hier findet ihr eine Übersicht über unsere Gruppen. Diese werden geleitet von mehreren erwachsenen ehemaligen Gruppenkindern und Quereinsteigern, die größtenteils die `}</span>
          <a
            className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-solid underline"
            href="https://www.dpsg-berlin.de/thema/ausbildung/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#4b231d] text-[20px]">
              Modul-Ausbildung
            </span>
          </a>
          <span>{` der DPSG absolviert haben, und treffen sich in unserem Gruppenräume in der Johann-Georg-Straße 8, 10709 Berlin.`}</span>
        </p>
        <p className="font-['Poppins:Regular',sans-serif] leading-[normal] text-[20px]">
          <span>
            <br aria-hidden="true" />
            {`Mehr über die Stufenkonzeption erfahrt ihr auch `}
          </span>
          <a
            className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-solid underline"
            href="https://dpsg.de/de/stufen.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#4b231d] text-[20px]">
              hier
            </span>
          </a>
          <span>{`. Wenn du Lust hast, mal vorbeizuschauen: `}</span>
          <a
            className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-solid underline"
            href="mailto:vorstand@dpsg-phoenix.de"
          >
            <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#4b231d] text-[20px]">
              Schreib uns
            </span>
          </a>
          <span>{` doch einfach mal!`}</span>
        </p>
      </div>

      <MaskGroup3 />

      {/* Wölflinge Section */}
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-81px)] not-italic text-[#4b231d] text-[48px] text-nowrap top-[958px]">
        Wölflinge
      </p>
      <MaskGroup />
      <div
        className="absolute aspect-[48/48] left-[62.99%] right-[33.19%] top-[966px]"
        data-name="image 5"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage5}
        />
      </div>
      <GroupDescription
        text="Hier treffen sich die 6- bis 10-Jährigen, um zu spielen, Pfadfindertechniken zu lernen und dabei einige Abenteuer zu erleben."
        text1="Leiter: Vero und Katha"
        text2="Gruppenstunde: Dienstags 17-18:30 Uhr"
        additionalClassNames="left-[calc(50%-76px)] top-[1055px] w-[634px]"
      />

      {/* Jungpfadfinder Section */}
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-537px)] not-italic text-[#4b231d] text-[48px] text-nowrap top-[1606px]">
        Jungpfadfinder
      </p>
      <MaskGroup1 />
      <div
        className="absolute aspect-[48/48] left-[41.39%] right-[55.28%] top-[1615px]"
        data-name="image 8"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage8}
        />
      </div>
      <GroupDescription
        text="Unsere Gruppe für die 10- bis 14-Jährigen. Wir treffen uns nicht nur zum Herumtoben, sondern fahren auch oft auf Wochenenden oder machen Aktionen, um unsere Gruppenkasse zu füllen (und das Geld dann bei anderen Aktionen wieder auszugeben ;) )"
        text1="Leiter: Jonathan und Carlo"
        text2="Gruppenstunde: Mittwochs 17-18:30 Uhr"
        additionalClassNames="left-[calc(50%-537px)] top-[1695px] w-[608px]"
      />

      {/* Pfadfinder Section */}
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-81px)] not-italic text-[#4b231d] text-[48px] text-nowrap top-[2228px]">
        Pfadfinder
      </p>
      <MaskGroup2 />
      <Tree1StreamlinePlump />
      <GroupDescription
        text="Wir sind zwischen 13 und 16 Jahre alt, sind mal mehr, mal weniger produktiv, aber dann immer doch dabei, wenn es darum geht, das nächste große Lager zu planen."
        text1="Leiter: Carmen"
        text2="Gruppenstunde: Mittwochs 19-20:30 Uhr"
        additionalClassNames="left-[calc(50%-81px)] top-[2323px] w-[659px]"
      />

      {/* Rover Section */}
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-537px)] not-italic text-[#4b231d] text-[48px] text-nowrap top-[2858px]">
        Rover
      </p>
      <div
        className="absolute inset-[78.95%_11.83%_11.59%_64.29%]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.25_fb12699e 1"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            alt=""
            className="absolute h-[132.91%] left-0 max-w-none top-[-23.38%] w-[97.24%]"
            src={imgWhatsAppImage20251023At075425Fb12699E1}
          />
        </div>
      </div>
      <div
        className="absolute aspect-[48/48] left-[24.17%] right-[72.5%] top-[2870px]"
        data-name="image 7"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage7}
        />
      </div>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-537px)] not-italic text-[#4b231d] text-[18px] top-[2954px] w-[740px]">
        Rover, das ist die Stufe für die Ü16-Jährigen. Wir treffen uns meist
        einmal in der Woche, sitzen gemütlich zusammen und wenn wir Lust haben,
        planen wir Wochenendaktionen, auch mal mit den anderen Berliner Stämmen.
        <br aria-hidden="true" />
        Auch wenn wir eigentlich schon zu groß für Aufsichtspersonen sind, haben
        wir Sebel als Leiter und treffen uns Dienstags um 19 Uhr.
      </p>

      <MaskGroup4 />
      <div className="absolute h-[841px] left-0 opacity-90 shadow-[0px_4px_4px_0px_rgba(0,0,0,0)] top-[-16px] w-full" />

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
