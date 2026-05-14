import { useState } from "react";
import svgPaths from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-6vv469uzwg";
import clsx from "clsx";
import imgWhatsAppImage20251023At075425Db92F9452 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/8997c3d4f00b7dd638f088ce1016a67d883f4c73.png";
import imgWhatsAppImage20251023At07542558E701032 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/d7cef4297b572f183d6fa303b0c12989c9da59b5.png";
import imgDsc502 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/15b2424ee2a63a4684f33a828d861183bbbfdb53.png";
import imgWhatsAppImage20251023At0754243B93Df582 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/a0d590e82b649763bc477a9c6c8abe1545318a1e.png";
import imgRectangle83 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/bb2addb1b1c2288bf58e453058c13d80f3e89471.png";
import imgStapel1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/d579280f18d932ef5af309af775d22c7b63f1ccb.png";
import imgShirt1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/d6e81e916b70e318b2ffde8f3a6d28205fab4215.png";
import imgImage5 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/57409b2091f4079a37335871134cbff02bf8b509.png";
import imgImage8 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/93c5798398356cacf5ca8577fe60e89ae7e4c966.png";
import imgImage7 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/a45661cd0aa6621a200399cbe91328ffa4666f2b.png";
import imgPhxLogoTransparent1 from "../Beispiel/Startseite für Pfadfindergruppe/src/assets/5174fb93f5743f00f1d99636a83091358458c025.png";
import {
  imgWhatsAppImage20251023At075425Db92F9451,
  imgWhatsAppImage20251023At07542558E701031,
  imgDsc000501,
  imgWhatsAppImage20251023At0754243B93Df581,
  imgStapel,
  imgWhatsAppImage20251023At075425Db92F9453,
  imgWhatsAppImage20251023At0754243B93Df583,
  imgShirt,
} from "../Beispiel/Startseite für Pfadfindergruppe/src/imports/svg-0mdeb";

type HeaderProps = {
  onNavigate: (page: string) => void;
};

type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({
  children,
  additionalClassNames = "",
}: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("absolute", additionalClassNames)}>
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 86 86"
      >
        {children}
      </svg>
    </div>
  );
}

function GenericButton() {
  return (
    <div
      className="absolute h-[48px] left-[calc(50%-106px)] top-[3295px] w-[211px]"
      data-name="Generic button"
    >
      <div className="absolute bg-[#7ae689] inset-0 rounded-[5px]" />
    </div>
  );
}

function MaskGroup({
  isHovered,
  onHover,
}: {
  isHovered: boolean;
  onHover: () => void;
}) {
  return (
    <div
      className={clsx(
        "absolute contents left-[calc(50%+39px)] top-[112px] transition-all duration-500",
        isHovered ? "z-30" : "z-10",
      )}
      data-name="Mask group"
      onMouseEnter={onHover}
    >
      <div
        className={clsx(
          "absolute h-[550.586px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[15px_81px] mask-size-[398px_420.148px] top-[31px] w-[412.939px] transition-all duration-500 cursor-pointer",
          isHovered
            ? "left-[calc(50%-100px)] scale-105"
            : "left-[calc(50%+24px)]",
        )}
        data-name="WhatsApp Image 2025-10-23 at 07.54.25_db92f945 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At075425Db92F9451}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgWhatsAppImage20251023At075425Db92F9452}
        />
      </div>
    </div>
  );
}

function MaskGroup1({
  isHovered,
  onHover,
}: {
  isHovered: boolean;
  onHover: () => void;
}) {
  return (
    <div
      className={clsx(
        "absolute contents left-[calc(50%+309px)] top-[270.7px] transition-all duration-500",
        isHovered ? "z-30" : "z-10",
      )}
      data-name="Mask group"
      onMouseEnter={onHover}
    >
      <div
        className={clsx(
          "absolute h-[419.199px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[15.199px_83.977px] mask-size-[286px_301.916px] top-[186.73px] w-[314.399px] transition-all duration-500 cursor-pointer",
          isHovered
            ? "left-[calc(50%+50px)] scale-105"
            : "left-[calc(50%+309px)]",
        )}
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

function MaskGroup2({
  isHovered,
  onHover,
}: {
  isHovered: boolean;
  onHover: () => void;
}) {
  return (
    <div
      className={clsx(
        "absolute contents left-[calc(56.25%+27px)] top-[493.45px] transition-all duration-500",
        isHovered ? "z-30" : "z-10",
      )}
      data-name="Mask group"
      onMouseEnter={onHover}
    >
      <div
        className={clsx(
          "absolute h-[294.878px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[82.253px_-2.991px] mask-size-[285px_300.86px] top-[496.44px] w-[393.298px] transition-all duration-500 cursor-pointer",
          isHovered
            ? "left-[calc(50%-50px)] scale-105"
            : "left-[calc(50%+117px)]",
        )}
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

function MaskGroup3({
  isHovered,
  onHover,
}: {
  isHovered: boolean;
  onHover: () => void;
}) {
  return (
    <div
      className={clsx(
        "absolute contents left-[calc(75%+20px)] top-[550.45px] transition-all duration-500",
        isHovered ? "z-30" : "z-10",
      )}
      data-name="Mask group"
      onMouseEnter={onHover}
    >
      <div
        className={clsx(
          "absolute h-[189.821px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[31.381px_-2.604px] mask-size-[185px_195.295px] top-[553.06px] w-[253.095px] transition-all duration-500 cursor-pointer",
          isHovered
            ? "left-[calc(50%+100px)] scale-105"
            : "left-[calc(50%+380px)]",
        )}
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

function Group5({
  hoveredImage,
  setHoveredImage,
}: {
  hoveredImage: number | null;
  setHoveredImage: (n: number | null) => void;
}) {
  return (
    <div
      className="absolute contents left-0 top-0"
      onMouseLeave={() => setHoveredImage(null)}
    >
      <div className="absolute bg-[#221872] h-[844px] left-0 opacity-90 top-0 w-full" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-595px)] not-italic text-[24px] text-white top-[573px] w-[370px] z-20">
        Werde Teil unserer Abenteuer
      </p>
      <div className="absolute font-['Poppins:Bold',sans-serif] leading-[0] left-[calc(50%-595px)] not-italic text-[#faf4e1] text-[96px] top-[172px] w-[670px] z-20">
        <p className="leading-[120px] mb-0">{`Wachse `}</p>
        <p className="leading-[120px] mb-0">
          <span>{`im `}</span>
          <span className="text-[#ffa352]">Team</span>{" "}
        </p>
        <p className="leading-[120px]">
          <span>{`und im `}</span>
          <span className="text-[#7ae689]">Tun</span>
        </p>
      </div>
      <MaskGroup
        isHovered={hoveredImage === 1}
        onHover={() => setHoveredImage(1)}
      />
      <MaskGroup1
        isHovered={hoveredImage === 2}
        onHover={() => setHoveredImage(2)}
      />
      <MaskGroup2
        isHovered={hoveredImage === 3}
        onHover={() => setHoveredImage(3)}
      />
      <MaskGroup3
        isHovered={hoveredImage === 4}
        onHover={() => setHoveredImage(4)}
      />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[calc(28.13%-39px)] top-[1874px] translate-x-[-50%]">
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-354px)] not-italic text-[#0f092b] text-[48px] text-nowrap top-[1874px]">
        Für wen ist das
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bottom-[131px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] items-start leading-[normal] left-[calc(50%+253px)] not-italic text-[16px] text-[rgba(251,249,237,0.5)] translate-x-[-50%] w-[197px]">
      <p className="h-[37px] relative shrink-0 w-[220px]">Anmeldeformular</p>
      <p className="h-[36px] relative shrink-0 w-[220px]">Lastschriftmandat</p>
      <p className="h-[30px] relative shrink-0 w-[230px]">
        Sommerlager Packliste
      </p>
    </div>
  );
}

function Frame2({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute bottom-[62.31px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[7px] items-start leading-[normal] left-[calc(50%-197px)] not-italic text-[16px] translate-x-[-50%] w-[129px]">
      <p
        className="h-[28px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[106px] cursor-pointer hover:text-[rgba(250,244,225,0.8)] transition-colors"
        onClick={() => onNavigate("impressum")}
      >
        Rechtliches
      </p>
      <p className="relative shrink-0 text-[rgba(255,255,255,0.6)] text-nowrap">
        Ruesthaus.de
      </p>
      <p className="relative shrink-0 text-[rgba(255,255,255,0.6)] w-[166px]">
        dpsg-berlin.de
      </p>
      <p className="h-[27.692px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[135px]">
        dpsg.de
      </p>
      <p className="h-[30px] relative shrink-0 text-[rgba(250,244,225,0.6)] w-[145px]">
        Jugend-netz.de
      </p>
    </div>
  );
}

function Phoenix() {
  return (
    <div
      className="absolute bottom-[136.36px] h-[123.641px] left-[calc(50%-49px)] w-[97.467px]"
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

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div
      className="absolute left-1/2 translate-x-[-50%] bottom-0 w-full h-[322px]"
      data-name="footer"
    >
      <div
        className="absolute bg-[#3c3753] bottom-0 h-[322px] left-1/2 translate-x-[-50%] w-full"
        data-name="footer leiste"
      />
      <p className="absolute bottom-[259px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%-273px)] not-italic text-[16px] text-white translate-y-[100%] w-[171px]">
        Weiterführende Links
      </p>
      <p className="absolute bottom-[260px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%+153px)] not-italic text-[16px] text-nowrap text-white translate-y-[100%]">
        Unterlagen
      </p>
      <Frame1 />
      <Frame2 onNavigate={onNavigate} />
      <Phoenix />
    </div>
  );
}

function ContactInfo() {
  return (
    <div className="absolute left-[calc(50%-467px)] top-[3980px] w-[934px] h-[510px]">
      <div className="absolute bg-[rgba(169,227,177,0.4)] inset-0 rounded-[10px]" />

      {/* Map Image */}
      <div className="absolute right-[49px] top-[46px] w-[418px] h-[406px] rounded-[5px] overflow-hidden border-[5px] border-[#4d3ec3]">
        <img
          alt=""
          className="w-full h-full object-cover"
          src={imgRectangle83}
        />
      </div>

      {/* Contact Details Container */}
      <div className="absolute left-[46px] top-[46px] flex flex-col gap-[60px]">
        {/* E-Mail */}
        <div className="flex items-start gap-[27px]">
          <div className="w-[70px] h-[70px] bg-[#ffdea8] rounded-[5px] flex items-center justify-center shrink-0">
            <svg className="w-[39px] h-[28px]" fill="none" viewBox="0 0 39 28">
              <path d={svgPaths.p91cd00} fill="#4D3EC3" />
            </svg>
          </div>
          <div className="flex flex-col pt-2">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#0f092b] mb-1">
              E-Mail
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#0f092b]">
              vorstand@dpsg-phoenix.de
            </p>
          </div>
        </div>

        {/* Adresse */}
        <div className="flex items-start gap-[27px]">
          <div className="w-[70px] h-[70px] bg-[#ffdea8] rounded-[5px] flex items-center justify-center shrink-0">
            <svg className="w-[46px] h-[46px]" fill="none" viewBox="0 0 46 46">
              <g clipPath="url(#clip0_1_531)">
                <path d={svgPaths.p1f0f0200} fill="#4D3EC3" />
                <path d={svgPaths.pf9b0500} fill="#4D3EC3" />
              </g>
              <defs>
                <clipPath id="clip0_1_531">
                  <rect fill="white" height="46" width="46" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="flex flex-col pt-2">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#0f092b] mb-1">
              Adresse
            </p>
            <div className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#0f092b]">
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
            <p className="font-['Poppins:SemiBold',sans-serif] text-[16px] text-[#0f092b] mb-1">
              Öffnungszeiten
            </p>
            <div className="font-['Poppins:Regular',sans-serif] text-[16px] text-[#0f092b] grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
              <span>Di. 17:00 - 18:30</span>
              <span>19:00 - 20:30</span>
              <span>Mi. 17:00 - 18:30</span>
              <span>19:00 - 20:30</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Links({ image }: { image: string }) {
  return (
    <div
      className="absolute left-[20px] top-[24px] w-[277px] h-[348px]"
      data-name="links"
    >
      <div
        className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19.388px_54.691px] mask-size-[277.134px_348.013px] rounded-[5px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.25_db92f945 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At075425Db92F9453}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full"
          src={image}
        />
      </div>
    </div>
  );
}

function Rechts({ image }: { image: string }) {
  return (
    <div
      className="absolute right-0 top-[78px] w-[255px] h-[348px]"
      data-name="rechts"
    >
      <div
        className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.692px] mask-size-[255.266px_347.875px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.24_3b93df58 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At0754243B93Df583}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={image}
        />
      </div>
    </div>
  );
}

function Mitte({ image }: { image: string }) {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 top-0 w-[539px] h-[427px]"
      data-name="mitte"
    >
      <div
        className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[30.793px_141.418px] mask-size-[537.162px_426.536px]"
        data-name="shirt"
        style={{ maskImage: `url('${imgShirt}')` }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={image}
        />
      </div>
    </div>
  );
}

function Karusell() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      after: imgStapel1,
      links: imgWhatsAppImage20251023At075425Db92F9452,
      rechts: imgWhatsAppImage20251023At0754243B93Df582,
      mitte: imgWhatsAppImage20251023At07542558E701032,
    },
    {
      after: imgStapel1,
      links: imgWhatsAppImage20251023At0754243B93Df582,
      rechts: imgWhatsAppImage20251023At07542558E701032,
      mitte: imgWhatsAppImage20251023At075425Db92F9452,
    },
    {
      after: imgStapel1,
      links: imgWhatsAppImage20251023At07542558E701032,
      rechts: imgWhatsAppImage20251023At075425Db92F9452,
      mitte: imgWhatsAppImage20251023At0754243B93Df582,
    },
  ];

  const nextSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentImages = slides[currentSlide];

  return (
    <div
      className="absolute h-[426.705px] left-[calc(50%-595px)] top-[2816px] w-[1189.511px] select-none"
      data-name="Karusell"
    >
      <div className="absolute bg-[#463a79] h-[427px] left-1/2 -translate-x-1/2 rounded-[5px] top-0 w-[539px]" />
      <Links image={currentImages.links} />
      <Rechts image={currentImages.rechts} />
      <Mitte image={currentImages.mitte} />
      <div
        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer hover:opacity-80 transition-opacity z-10 w-[86px] h-[86px]"
        onClick={nextSlide}
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 86 86"
        >
          <g id="pfeil rechts">
            <circle cx="42.7676" cy="42.7676" fill="#7AE689" r="42.7676" />
            <path d={svgPaths.p3530d1f0} fill="#0F092B" />
          </g>
        </svg>
      </div>
      <div
        className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer hover:opacity-80 transition-opacity z-10 w-[86px] h-[86px]"
        onClick={prevSlide}
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 86 86"
        >
          <g id="pfeil links">
            <circle cx="42.7676" cy="42.7676" fill="#7AE689" r="42.7676" />
            <path d={svgPaths.p10a3f0b0} fill="#0F092B" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents left-[calc(43.75%+10px)] top-[3307px]">
      <div className="absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[calc(50%-106px)] not-italic text-[#0f092b] text-[16px] text-center text-nowrap top-[3319px] w-[211px] h-[48px] items-center -translate-y-1/2">
        <p className="leading-[normal]">Alle unsere Projekte</p>
      </div>
    </div>
  );
}

function GenericButton1() {
  return (
    <div
      className="absolute h-[48px] left-[calc(50%-537px)] top-[2245px] w-[211px]"
      data-name="Generic button"
    >
      <div className="absolute bg-[#7ae689] inset-0 rounded-[5px]" />
    </div>
  );
}

function GenericButton2() {
  return (
    <div
      className="absolute bg-[#ffa352] h-[48px] left-[calc(50%+115px)] rounded-[7px] top-[1537px] w-[162px]"
      data-name="Generic button"
    >
      <div className="absolute bg-[#ffa352] inset-0 rounded-[5px]" />
    </div>
  );
}

function Group() {
  return (
    <div className="relative h-[113px] w-[425px]" data-name="group">
      <div className="absolute bg-[#f3ae69] inset-0 rounded-[5px]" />
      <div className="absolute bg-[#faf4e1] inset-[13.27%_76.47%_12.39%_3.76%] rounded-[5px]" />
      <div
        className="absolute aspect-[48/48] left-[8%] right-[80.71%] top-[33px]"
        data-name="image 5"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage5}
        />
      </div>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] inset-[13.27%_51.06%_62.83%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[18px] text-nowrap">
        Wölflinge
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[39.82%_47.76%_38.94%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        6-10 Jährige
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[66.37%_43.29%_12.39%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        Di. 17:00 - 18:30
      </p>
    </div>
  );
}

function Group1() {
  return (
    <div className="relative h-[113px] w-[425px]" data-name="group">
      <div className="absolute bg-[#6fb3dd] inset-0 rounded-[5px]" />
      <div className="absolute bg-[#faf4e1] inset-[13.27%_76.47%_12.39%_3.76%] rounded-[5px]" />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] inset-[13.27%_37.88%_62.83%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[18px] text-nowrap">
        Jungpfadfinder
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[39.82%_46.35%_38.94%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        10-14 Jährige
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[66.37%_42.59%_12.39%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        Mi. 17:00 - 18:30
      </p>
      <div
        className="absolute aspect-[48/48] left-[8%] right-[80.71%] top-[33px]"
        data-name="image 8"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage8}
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
      className="absolute inset-[29.2%_80.71%_28.32%_8%] overflow-clip"
      data-name="Tree-1--Streamline-Plump"
    >
      <Tree1NatureTreePlantPineTrianglePark />
    </div>
  );
}

function Group2() {
  return (
    <div className="relative h-[113px] w-[425px]" data-name="group">
      <div className="absolute bg-[#8fd59e] inset-0 rounded-[5px]" />
      <div className="absolute bg-[#faf4e1] inset-[13.27%_76.47%_12.39%_3.76%] rounded-[5px]" />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] inset-[13.27%_48.94%_62.83%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[18px] text-nowrap">
        Pfadfinder
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[39.82%_46.59%_38.94%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        13-16 Jährige
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[66.37%_41.41%_12.39%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        Mi. 19:00 - 20:30
      </p>
      <Tree1StreamlinePlump />
    </div>
  );
}

function Group3() {
  return (
    <div className="relative h-[113px] w-[425px]" data-name="group">
      <div className="absolute bg-[#ef5c5c] inset-0 rounded-[5px]" />
      <div className="absolute bg-[#faf4e1] inset-[13.27%_76.47%_12.39%_3.76%] rounded-[5px]" />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] inset-[13.27%_59.06%_62.83%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[18px] text-nowrap">
        Rover
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[39.82%_49.65%_38.94%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">
        Ü16 Jährige
      </p>
      <p className="absolute font-['Poppins:Medium',sans-serif] inset-[66.37%_42.12%_12.39%_28.47%] leading-[normal] not-italic text-[#4b231d] text-[16px] text-nowrap">{`Di. 19:00 - 20:30 `}</p>
      <div
        className="absolute aspect-[48/48] left-[8%] right-[80.71%] top-[33px]"
        data-name="image 7"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage7}
        />
      </div>
    </div>
  );
}

function Group4({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute contents left-[calc(6.25%-17px)] top-[7px] z-50">
      <div
        className="absolute h-[49.763px] left-[calc(50%-647px)] top-[12.8px] w-[40.522px] z-50 cursor-pointer"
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
        className="absolute flex flex-col font-['Poppins:Bold',sans-serif] h-[61.285px] justify-center leading-[0] left-[calc(50%-596.48px)] not-italic text-[#0f092b] text-[24px] top-[37.64px] translate-y-[-50%] w-[190.481px] z-50 cursor-pointer"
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
      <Group4 onNavigate={onNavigate} />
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

export default function StartseiteInteractive({ onNavigate }: HeaderProps) {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  return (
    <div
      className="bg-[#faf4e1] relative w-full min-h-[4853px] overflow-x-hidden"
      data-name="Startseite v2 C, tri"
    >
      <Header onNavigate={onNavigate} />
      <div className="absolute bg-gradient-to-b border border-[#0f092b] border-solid from-[#faf4e1] h-[1776px] left-[-1px] to-[rgba(255,239,189,0.7)] top-[845px] w-full" />
      <div className="absolute bg-[rgba(50,37,109,0.9)] h-[794px] left-0 top-[2621px] w-full" />
      <GenericButton />
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(50%+115px)] not-italic text-[#0f092b] text-[16px] top-[1089px] w-[435px]">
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
      <Group5 hoveredImage={hoveredImage} setHoveredImage={setHoveredImage} />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-399px)] not-italic text-[#0f092b] text-[48px] text-nowrap top-[919px]">
        Was machen wir als Pfadfinder
      </p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-195px)] not-italic text-[#faf4e1] text-[48px] text-nowrap top-[2692px]">
        Unsere Projekte
      </p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-0.5px)] not-italic text-[#0f092b] text-[48px] text-center top-[3588px] translate-x-[-50%] w-[877px]">
        Werde Teil unseres Stammes
      </p>
      <Group6 />
      <Footer onNavigate={onNavigate} />
      <div className="absolute bg-[#d9d9d9] left-[calc(50%-594px)] size-[558px] top-[1059px]" />
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[0] left-[calc(50%-404px)] not-italic text-[#0f092b] text-[0px] top-[3726px] w-[808px]">
        <p className="leading-[normal] mb-0 text-[16px]">
          Du suchst ein Umfeld, in dem Abenteuer, Gemeinschaft und Verantwortung
          zusammengehören? Bei uns findest du Freundschaften, die bleiben,
          Aktivitäten, die dich fordern, und Erfahrungen, die dich wachsen
          lassen. Ob du gerne draußen unterwegs bist, neue Fähigkeiten lernen
          willst oder einfach eine Gruppe suchst, in der du du selbst sein
          kannst – wir freuen uns über jedes neue Mitglied, das unseren Stamm
          bereichert.
        </p>
        <p className="leading-[normal] mb-0 text-[16px]">&nbsp;</p>
        <p className="leading-[normal] text-[16px]">
          <span>{`Wenn du neugierig geworden bist und den nächsten Schritt gehen möchtest, findest du in unserem `}</span>
          <a
            className="[text-underline-position:from-font] cursor-pointer decoration-solid font-['Poppins:Regular',sans-serif] not-italic underline"
            href="https://ss"
          >
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal] text-[#0f092b] text-[16px]">
              Anmeldeformular
            </span>
          </a>
          <span>{` alle wichtigen Infos zu Einstieg, Beitrag und Ansprechpartnern. Füll es einfach aus und komm bei einer unserer Gruppenstunden vorbei – wir heißen dich gerne willkommen.`}</span>
        </p>
      </div>
      <ContactInfo />
      <Karusell />
      <Group10 />
      <div className="absolute font-['Poppins:Regular',sans-serif] h-[241px] leading-[normal] left-[calc(50%-537px)] not-italic text-[#0f092b] text-[16px] top-[1969px] w-[540px]">
        <p className="mb-0">{`Hier finden alle ihren Platz, die Abenteuer erleben, Werte stärken und gemeinsam wachsen möchten. Die Inhalte richten sich an neugierige Einsteiger, die erste Schritte im Pfadfinden gehen wollen, ebenso wie an erfahrene Mitglieder, die neue Herausforderungen suchen. `}</p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Auch Eltern und Unterstützer erhalten einen Einblick, wie das
          Pfadfinderprogramm Persönlichkeitsentwicklung, Verantwortung und
          soziales Miteinander fördert.
        </p>
      </div>
      <GenericButton1 />
      <GenericButton2 />
      <div className="absolute left-[calc(50%+125px)] top-[1874px] flex flex-col gap-[40px]">
        <Group />
        <Group1 />
        <Group2 />
        <Group3 />
      </div>
      <div className="absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[calc(50%+196.5px)] not-italic text-[#0f092b] text-[16px] text-center text-nowrap top-[1561px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal]">Lerne mehr</p>
      </div>
    </div>
  );
}
