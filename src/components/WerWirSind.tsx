import svgPaths from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-6vv469uzwg";
import imgPhxLogoTransparent1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/5174fb93f5743f00f1d99636a83091358458c025.png";
import imgRectangle83 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/bb2addb1b1c2288bf58e453058c13d80f3e89471.png";

type HeaderProps = {
  onNavigate: (page: string) => void;
};

function Group1() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-[#548757] h-[933px] left-0 opacity-90 top-0 w-full" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bottom-[103.3px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] items-start leading-[normal] left-[calc(50%+101px)] not-italic text-[16px] text-[rgba(251,249,237,0.5)] w-[197px]">
      <p className="aspect-[141/24] relative shrink-0 w-full">
        Anmeldeformular
      </p>
      <p className="aspect-[147/24] relative shrink-0 w-full">
        Lastschriftmandat
      </p>
      <p className="h-[27px] relative shrink-0 w-[205px]">
        (Sommerlager Packliste)
      </p>
    </div>
  );
}

function Phoenix() {
  return (
    <div
      className="absolute bottom-[104.36px] h-[123.642px] left-[calc(50%-49px)] w-[97.467px]"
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
              fill="var(--fill-0, #FFA352)"
              id="Vector"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.p17c80c00}
              fill="var(--fill-0, #FFA352)"
              id="Vector_2"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.p1f583a00}
              fill="var(--fill-0, #FFA352)"
              id="Vector_3"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.pe9ba680}
              fill="var(--fill-0, #FFA352)"
              id="Vector_4"
              stroke="var(--stroke-4, #FFA352)"
              strokeMiterlimit="10"
            />
            <path
              d={svgPaths.p2e353870}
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

function Frame2({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute bottom-[69px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[7px] items-start leading-[normal] left-[calc(50%-273px)] not-italic text-[16px] w-[129px]">
      <p
        className="h-[25px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[95px] cursor-pointer hover:text-[rgba(250,244,225,0.8)] transition-colors"
        onClick={() => onNavigate("impressum")}
      >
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
    <div className="absolute bottom-0 contents left-0" data-name="footer">
      <div
        className="absolute bg-[#4b231d] bottom-0 h-[292px] left-0 w-full"
        data-name="footer leiste"
      />
      <p className="absolute bottom-[227px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-273px)] not-italic text-[16px] text-white translate-y-[100%] w-[171px]">
        Weiterführende Links
      </p>
      <p className="absolute bottom-[228px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%+101px)] not-italic text-[16px] text-nowrap text-white translate-y-[100%]">
        Unterlagen
      </p>
      <Frame1 />
      <Phoenix />
      <Frame2 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-188px)] not-italic text-[#4b231d] text-[18px] top-[1136px]">
      <p className="absolute left-[calc(50%-188px)] top-[1136px] w-[149px]">
        der volle name
      </p>
      <p className="absolute left-[calc(50%-188px)] top-[1189px] w-[455px]">
        dies hier ist ein kleiner vorstellungs text in dem ich schreibe wie
        lange ich dabei bin und was mich motiviert in meiner stellung als leiter
        cielleicht noch etwas pfadfinderisches oder pedagogisches was ich gut
        kann oder mag.
      </p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-187px)] not-italic text-[#4b231d] text-[18px] top-[1452px]">
      <p className="absolute left-[calc(50%-187px)] top-[1452px] w-[149px]">
        der volle name
      </p>
      <p className="absolute left-[calc(50%-187px)] top-[1505px] w-[455px]">
        dies hier ist ein kleiner vorstellungs text in dem ich schreibe wie
        lange ich dabei bin und was mich motiviert in meiner stellung als leiter
        cielleicht noch etwas pfadfinderisches oder pedagogisches was ich gut
        kann oder mag.
      </p>
    </div>
  );
}

function ContactInfo() {
  return (
    <div className="absolute left-[calc(50%-420px)] top-[1945px] flex flex-col gap-[60px]">
      {/* E-Mail */}
      <div className="flex items-start gap-[27px]">
        <div className="w-[70px] h-[70px] bg-[#ffdea8] rounded-[5px] flex items-center justify-center shrink-0">
          <svg className="w-[39px] h-[28px]" fill="none" viewBox="0 0 39 28">
            <path d={svgPaths.p91cd00} fill="#4D3EC3" />
          </svg>
        </div>
        <div className="flex flex-col pt-2">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#4b231d] mb-1">
            E-Mail
          </p>
          <p className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#4b231d]">
            vorstand@dpsg-phoenix.de
          </p>
        </div>
      </div>

      {/* Adresse */}
      <div className="flex items-start gap-[27px]">
        <div className="w-[70px] h-[70px] bg-[#ffdea8] rounded-[5px] flex items-center justify-center shrink-0">
          <svg className="w-[46px] h-[46px]" fill="none" viewBox="0 0 46 46">
            <g clipPath="url(#clip0_3_1054)">
              <path d={svgPaths.p1f0f0200} fill="#4D3EC3" />
              <path d={svgPaths.pf9b0500} fill="#4D3EC3" />
            </g>
            <defs>
              <clipPath id="clip0_3_1054">
                <rect fill="white" height="46" width="46" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="flex flex-col pt-2">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#4b231d] mb-1">
            Adresse
          </p>
          <div className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#4b231d]">
            <p className="mb-0">Johann-Georg-Straße 8</p>
            <p>107009 Berlin</p>
          </div>
        </div>
      </div>

      {/* Öffnungszeiten */}
      <div className="flex items-start gap-[27px]">
        <div className="w-[70px] h-[70px] bg-[#ffdea8] rounded-[5px] flex items-center justify-center shrink-0">
          <svg className="w-[40px] h-[40px]" fill="none" viewBox="0 0 40 40">
            <g>
              <path d={svgPaths.p14045980} fill="#4D3EC3" />
              <path d={svgPaths.p1d2dfe00} fill="#4D3EC3" />
            </g>
          </svg>
        </div>
        <div className="flex flex-col pt-2">
          <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#4b231d] mb-1">
            Öffnungszeiten
          </p>
          <div className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#4b231d] grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
            <span>Di. 17:00 - 18:30</span>
            <span>19:00 - 20:30</span>
            <span>Mi. 17:00 - 18:30</span>
            <span>19:00 - 20:30</span>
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

export default function WerWirSind({ onNavigate }: HeaderProps) {
  return (
    <div
      className="bg-[#faf4e1] relative w-full min-h-[2923px] overflow-x-hidden"
      data-name="wer wir sind v2"
    >
      <Header onNavigate={onNavigate} />
      <div className="absolute bg-[#548757] h-[847px] left-0 opacity-30 top-[1784px] w-full" />
      <Group1 />
      <div
        className="absolute h-[493px] left-[calc(50%+193px)] top-[187px] w-[402px]"
        data-name="Phx_Logo_transparent 3"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgPhxLogoTransparent1}
        />
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-533px)] not-italic text-[#4b231d] text-[48px] text-nowrap top-[1013px]">
        Unser Stammesvorstand
      </p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-533px)] not-italic text-[#faf4e1] text-[48px] text-nowrap top-[187px]">
        Über unseren Stamm
      </p>
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-529px)] not-italic text-[#faf4e1] text-[18px] top-[293px] w-[634px]">
        <p className="mb-0">
          Wir sind der Stamm Phoenix im Diözesanverband Berlin der Deutschen
          Pfadfinder*Innenschaft Sankt Georg (DPSG). Unser Stamm wurde 2007 in
          der Gemeinde St. Ludwig gegründet und geht auf die Stämme Heilig Kreuz
          und Maximilian Kolbe zurück. Als Teil der DPSG bieten wir jungen
          Menschen einen Ort, an dem sie Gemeinschaft finden, sich
          weiterentwickeln und spannende Abenteuer erleben können.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Unsere Gruppenstunden finden einmal wöchentlich in unseren Räumen in
          der Johann-Georg-Straße 8, 10709 Berlin statt. Dort treffen sich
          unsere vier Altersstufen – die Wölflinge (6–9 Jahre), die
          Jungpfadfinder*innen (9–12 Jahre), die Pfadis (12–16 Jahre) und die
          Rover (16–21 Jahre) – um gemeinsam zu lernen, zu spielen und zu
          wachsen.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Neben den regelmäßigen Gruppenstunden bieten wir ein vielfältiges
          Programm, das Pfingst-, Sommer- und Winterlager und andere coole
          Aktionen umfasst. Diese finden an verschiedenen Orten in Deutschland
          und manchmal auch im Ausland statt. Hier sammeln wir nicht nur
          unvergessliche Erlebnisse, sondern auch wertvolle Erfahrungen, die uns
          als Gemeinschaft stärken.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Ein wichtiger Bestandteil unserer Aktivitäten ist das Leben und
          Erleben in der Natur, weshalb wir bei unseren Lagern auch meistens
          draußen zelten. Lasst Euch davon jedoch nicht abschrecken – unser
          Programm ist flexibel und kann individuell angepasst werden, sodass
          für jeden etwas dabei ist.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Wir freuen uns immer über neue Leute – sowohl Neulinge als auch
          Wiedereinsteiger. Wenn Du Interesse hast, an unseren Gruppenstunden
          teilzunehmen oder sogar selbst eine Gruppenstunde zu leiten,
          kontaktiere uns gerne unter vorstand@dpsg-phoenix.de.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Für einen aktuellen Einblick in unsere Aktivitäten und Projekte
          empfehlen wir, uns auf Instagram unter @dpsg_phoenix zu folgen.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>Wir freuen uns darauf, Dich kennenzulernen!</p>
      </div>
      <Footer />
      <div className="absolute bg-[#d9d9d9] left-[calc(50%-533px)] size-[253px] top-[1136px]" />
      <div className="absolute bg-[#d9d9d9] left-[calc(50%-533px)] size-[253px] top-[1452px]" />
      <Group2 />
      <Group3 />
      <div className="absolute h-[406px] left-[calc(50%)] pointer-events-none top-[1945px] w-[418px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover size-full"
          src={imgRectangle83}
        />
        <div
          aria-hidden="true"
          className="absolute border-[#f4b551] border-[5px] border-solid inset-0"
        />
      </div>
      <ContactInfo />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-420px)] not-italic text-[#4b231d] text-[48px] text-nowrap top-[1833px]">
        Wie man uns erreicht
      </p>
    </div>
  );
}
