import { useState } from "react";
import svgPaths from "../imports/svg-6vv469uzwg";
import clsx from "clsx";
import imgWhatsAppImage20251023At075425Db92F9452 from "figma:asset/8997c3d4f00b7dd638f088ce1016a67d883f4c73.png";
import imgWhatsAppImage20251023At07542558E701032 from "figma:asset/d7cef4297b572f183d6fa303b0c12989c9da59b5.png";
import imgDsc502 from "figma:asset/15b2424ee2a63a4684f33a828d861183bbbfdb53.png";
import imgWhatsAppImage20251023At0754243B93Df582 from "figma:asset/a0d590e82b649763bc477a9c6c8abe1545318a1e.png";
import imgRectangle83 from "figma:asset/bb2addb1b1c2288bf58e453058c13d80f3e89471.png";
import imgStapel1 from "figma:asset/d579280f18d932ef5af309af775d22c7b63f1ccb.png";
import imgShirt1 from "figma:asset/d6e81e916b70e318b2ffde8f3a6d28205fab4215.png";
import imgImage5 from "figma:asset/57409b2091f4079a37335871134cbff02bf8b509.png";
import imgImage8 from "figma:asset/93c5798398356cacf5ca8577fe60e89ae7e4c966.png";
import imgImage7 from "figma:asset/a45661cd0aa6621a200399cbe91328ffa4666f2b.png";
import imgPhxLogoTransparent1 from "figma:asset/5174fb93f5743f00f1d99636a83091358458c025.png";
import {
  imgWhatsAppImage20251023At075425Db92F9451,
  imgWhatsAppImage20251023At07542558E701031,
  imgDsc000501,
  imgWhatsAppImage20251023At0754243B93Df581,
  imgStapel,
  imgWhatsAppImage20251023At075425Db92F9453,
  imgWhatsAppImage20251023At0754243B93Df583,
  imgShirt,
} from "../imports/svg-0mdeb";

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
      className="absolute h-[48px] left-[calc(37.5%+74px)] top-[3295px] w-[211px]"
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
        "absolute contents left-[calc(68.75%+39px)] top-[270.7px] transition-all duration-500",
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
            : "left-[calc(68.75%+23.8px)]",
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
            : "left-[calc(50%+34.75px)]",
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
            : "left-[calc(68.75%+78.62px)]",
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
      <div className="absolute bg-[#221872] h-[844px] left-0 opacity-90 top-0 w-[1440px]" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(6.25%+35px)] not-italic text-[24px] text-white top-[573px] w-[370px] z-20">
        Werde Teil unserer Abenteuer
      </p>
      <div className="absolute font-['Poppins:Bold',sans-serif] leading-[0] left-[calc(6.25%+35px)] not-italic text-[#faf4e1] text-[96px] top-[172px] w-[670px] z-20">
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
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(28.13%-222px)] not-italic text-[#0f092b] text-[48px] text-nowrap top-[1874px]">
        Für wen ist das
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bottom-[131px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] items-start leading-[normal] left-[calc(65.63%-25.5px)] not-italic text-[18px] text-[rgba(251,249,237,0.5)] translate-x-[-50%] w-[197px]">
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
    <div className="absolute bottom-[62.31px] content-stretch flex flex-col font-['Poppins:Regular',sans-serif] gap-[7px] items-start leading-[normal] left-[calc(34.38%+16.5px)] not-italic text-[18px] translate-x-[-50%] w-[129px]">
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
      className="absolute bottom-[136.36px] h-[123.641px] left-[calc(50%-0.27px)] translate-x-[-50%] w-[97.467px]"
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
      className="absolute left-1/2 translate-x-[-50%] bottom-0 w-[1440px] h-[322px]"
      data-name="footer"
    >
      <div
        className="absolute bg-[#3c3753] bottom-0 h-[322px] left-1/2 translate-x-[-50%] w-[1440px]"
        data-name="footer leiste"
      />
      <p className="absolute bottom-[259px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(37.5%-93px)] not-italic text-[16px] text-white translate-y-[100%] w-[171px]">
        Weiterführende Links
      </p>
      <p className="absolute bottom-[260px] font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(59.38%-34px)] not-italic text-[16px] text-nowrap text-white translate-y-[100%]">
        Unterlagen
      </p>
      <Frame1 />
      <Frame2 onNavigate={onNavigate} />
      <Phoenix />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[calc(18.75%+41px)] top-[4156px]">
      <div className="absolute bg-[#ffdea8] left-[calc(18.75%+41px)] rounded-[5px] size-[70px] top-[4161px] flex items-center justify-center">
        <svg
          className="block w-[46px] h-[46px]"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 46 46"
        >
          <g clipPath="url(#clip0_1_531)" id="Location--Streamline-Carbon">
            <path
              d={svgPaths.p1f0f0200}
              fill="var(--fill-0, #4D3EC3)"
              id="Vector"
            />
            <path
              d={svgPaths.pf9b0500}
              fill="var(--fill-0, #4D3EC3)"
              id="Vector_2"
            />
            <g id="_Transparent_Rectangle_"></g>
          </g>
          <defs>
            <clipPath id="clip0_1_531">
              <rect fill="white" height="46" width="46" />
            </clipPath>
          </defs>
        </svg>
      </div>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[calc(25%+38px)] not-italic text-[#0f092b] text-[16px] top-[4156px] w-[139px]">
        Adresse
      </p>
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(25%+38px)] not-italic text-[#0f092b] text-[16px] top-[4187px] w-[201px]">
        <p className="mb-0">Johann-Georg-Straße 8</p>
        <p>107009 Berlin</p>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents leading-[normal] left-[calc(25%+37px)] not-italic text-[#0f092b] text-[16px] top-[4298px]">
      <p className="absolute font-['Poppins:SemiBold',sans-serif] left-[calc(25%+37px)] top-[4298px] w-[129px]">
        Öffnungszeiten
      </p>
      <p className="absolute font-['Poppins:Regular',sans-serif] left-[calc(25%+37px)] top-[4329px] w-[129px]">
        Di. 17:00 - 18:30
      </p>
      <p className="absolute font-['Poppins:Regular',sans-serif] left-[calc(25%+37px)] text-nowrap top-[4384px]">
        Mi. 17:00 - 18:30
      </p>
      <p className="absolute font-['Poppins:Regular',sans-serif] left-[calc(25%+60px)] text-nowrap top-[4353px]">
        19:00 - 20:30
      </p>
      <p className="absolute font-['Poppins:Regular',sans-serif] left-[calc(25%+62.4px)] text-nowrap top-[4408px]">
        19:00 - 20:30
      </p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[calc(18.75%+41px)] top-[4026px]">
      <div className="absolute bg-[#ffdea8] left-[calc(18.75%+41px)] rounded-[5px] size-[70px] top-[4026px]" />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[calc(25%+38px)] not-italic text-[#0f092b] text-[16px] top-[4033px] w-[139px]">
        E-Mail
      </p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(25%+38px)] not-italic text-[#0f092b] text-[16px] top-[4064px] w-[227px]">
        vorstand@dpsg-phoenix.de
      </p>
      <div
        className="absolute h-[28px] left-[calc(18.75%+56px)] top-[4047px] w-[39px]"
        data-name="Vector"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 39 28"
        >
          <path
            d={svgPaths.p91cd00}
            fill="var(--fill-0, #4D3EC3)"
            id="Vector"
          />
        </svg>
      </div>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute h-[40px] left-[calc(18.75%+55px)] top-[4308px] w-[40px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 40 40"
      >
        <g id="Group 32">
          <path
            d={svgPaths.p14045980}
            fill="var(--fill-0, #4D3EC3)"
            id="Vector"
          />
          <path
            d={svgPaths.p1d2dfe00}
            fill="var(--fill-0, #4D3EC3)"
            id="Vector_2"
          />
          <g id="_Transparent_Rectangle_"></g>
        </g>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents left-1/2 top-[3980px] translate-x-[-50%]">
      <div className="absolute bg-[rgba(169,227,177,0.4)] h-[510px] left-[calc(12.5%+73px)] rounded-[10px] top-[3980px] w-[934px]" />
      <div className="absolute h-[406px] left-[calc(43.75%+70px)] pointer-events-none rounded-[5px] top-[4026px] w-[418px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[5px] size-full"
          src={imgRectangle83}
        />
        <div
          aria-hidden="true"
          className="absolute border-[#4d3ec3] border-[5px] border-solid inset-0 rounded-[5px]"
        />
      </div>
      <Group8 />
      <Group9 />
      <Group7 />
      <div className="absolute bg-[#ffdea8] left-[calc(18.75%+40px)] rounded-[5px] size-[70px] top-[4295px]" />
      <Group12 />
    </div>
  );
}

function After() {
  return (
    <div
      className="absolute contents left-[0.24px] top-[79px]"
      data-name="after"
    >
      <div
        className="absolute h-[367px] left-[0.24px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_8px] mask-size-[277px_347.99px] top-[71px] w-[276px]"
        data-name="stapel"
        style={{ maskImage: `url('${imgStapel}')` }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgStapel1}
        />
      </div>
    </div>
  );
}

function Links() {
  return (
    <div
      className="absolute contents inset-[18.44%_76.7%_0_0]"
      data-name="links"
    >
      <div
        className="absolute aspect-[1200/1600] left-[-1.63%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19.388px_54.691px] mask-size-[277.134px_348.013px] right-[75.27%] rounded-[5px] top-[24px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.25_db92f945 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At075425Db92F9453}')`,
        }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full"
          src={imgWhatsAppImage20251023At075425Db92F9452}
        />
      </div>
    </div>
  );
}

function Rechts() {
  return (
    <div
      className="absolute contents inset-[18.44%_0_0.03%_78.54%]"
      data-name="rechts"
    >
      <div
        className="absolute aspect-[392/478] left-[78.54%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.692px] mask-size-[255.266px_347.875px] right-[-2.58%] top-[78px]"
        data-name="WhatsApp Image 2025-10-23 at 07.54.24_3b93df58 1"
        style={{
          maskImage: `url('${imgWhatsAppImage20251023At0754243B93Df583}')`,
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

function Mitte() {
  return (
    <div
      className="absolute contents inset-[0_27.42%_0.04%_27.42%]"
      data-name="mitte"
    >
      <div
        className="absolute aspect-[440.263/783] left-[24.83%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[30.793px_141.418px] mask-size-[537.162px_426.536px] right-[27.41%] top-[-141.42px]"
        data-name="shirt"
        style={{ maskImage: `url('${imgShirt}')` }}
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgShirt1}
        />
      </div>
    </div>
  );
}

function PfeilRechts() {
  return (
    <Wrapper additionalClassNames="inset-[49.18%_8.05%_30.78%_84.76%]">
      <g id="pfeil rechts">
        <circle
          cx="42.7676"
          cy="42.7676"
          fill="var(--fill-0, #7AE689)"
          id="Ellipse 17"
          r="42.7676"
        />
        <path
          d={svgPaths.p3530d1f0}
          fill="var(--stroke-0, #0F092B)"
          id="Arrow 1"
        />
      </g>
    </Wrapper>
  );
}

function PfeilLinks() {
  return (
    <Wrapper additionalClassNames="inset-[49.18%_84.66%_30.78%_8.15%]">
      <g id="pfeil links">
        <circle
          cx="42.7676"
          cy="42.7676"
          fill="var(--fill-0, #7AE689)"
          id="Ellipse 16"
          r="42.7676"
        />
        <path
          d={svgPaths.p10a3f0b0}
          fill="var(--stroke-0, #0F092B)"
          id="Arrow 2"
        />
      </g>
    </Wrapper>
  );
}

function Karusell() {
  return (
    <div
      className="absolute h-[426.705px] left-[calc(6.25%+35px)] top-[2816px] w-[1189.511px]"
      data-name="Karusell"
    >
      <div className="absolute bg-[#463a79] h-[427px] left-[324.24px] rounded-[5px] top-0 w-[539px]" />
      <After />
      <Links />
      <Rechts />
      <Mitte />
      <PfeilRechts />
      <PfeilLinks />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents left-[calc(43.75%+10px)] top-[3307px]">
      <div className="absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[calc(43.75%+89px)] not-italic text-[#0f092b] text-[16px] text-center text-nowrap top-[3319px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal]">Alle unsere Projekte</p>
      </div>
    </div>
  );
}

function GenericButton1() {
  return (
    <div
      className="absolute h-[48px] left-[calc(12.5%+3px)] top-[2245px] w-[211px]"
      data-name="Generic button"
    >
      <div className="absolute bg-[#7ae689] inset-0 rounded-[5px]" />
    </div>
  );
}

function GenericButton2() {
  return (
    <div
      className="absolute bg-[#ffa352] h-[48px] left-[calc(56.25%+25px)] rounded-[7px] top-[1537px] w-[162px]"
      data-name="Generic button"
    >
      <div className="absolute bg-[#ffa352] inset-0 rounded-[5px]" />
    </div>
  );
}

function Group() {
  return (
    <div
      className="absolute h-[113px] left-[calc(56.25%+35px)] top-[1874px] w-[425px]"
      data-name="group"
    >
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
    <div
      className="absolute h-[113px] left-[calc(56.25%+35px)] top-[2027px] w-[425px]"
      data-name="group"
    >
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
    <div
      className="absolute h-[113px] left-[calc(56.25%+34px)] top-[2180px] w-[425px]"
      data-name="group"
    >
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
    <div
      className="absolute h-[113px] left-[calc(56.25%+35px)] top-[2333px] w-[425px]"
      data-name="group"
    >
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
        className="absolute h-[49.763px] left-[calc(6.25%-17px)] top-[12.8px] w-[40.522px] z-50 cursor-pointer"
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
        className="absolute flex flex-col font-['Poppins:Bold',sans-serif] h-[61.285px] justify-center leading-[0] left-[calc(6.25%+33.52px)] not-italic text-[#0f092b] text-[24px] top-[37.64px] translate-y-[-50%] w-[190.481px] z-50 cursor-pointer"
        onClick={() => onNavigate("home")}
      >
        <p className="leading-[32px]">DPSG-Phoenix</p>
      </div>
    </div>
  );
}

function Frame({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute content-stretch flex font-['Poppins:SemiBold',sans-serif] gap-[25px] items-center justify-end leading-[58px] left-[calc(56.25%+76px)] not-italic text-[#4b231d] text-[16px] text-nowrap top-[9px] z-50">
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
      <div className="absolute bg-[#faf4e1] h-[75px] left-0 top-0 w-[1440px] z-50" />
      <Group4 onNavigate={onNavigate} />
      <Frame onNavigate={onNavigate} />
      <div className="absolute h-0 left-0 top-[75px] w-[1440px] z-50">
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

export default function StartseiteV2CTri({ onNavigate }: HeaderProps) {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  return (
    <div
      className="bg-[#faf4e1] relative w-[1440px] h-[4853px] mx-auto"
      data-name="Startseite v2 C, tri"
    >
      <Header onNavigate={onNavigate} />
      <div className="absolute bg-gradient-to-b border border-[#0f092b] border-solid from-[#faf4e1] h-[1776px] left-[-1px] to-[rgba(255,239,189,0.7)] top-[845px] w-[1440px]" />
      <div className="absolute bg-[rgba(50,37,109,0.9)] h-[794px] left-0 top-[2621px] w-[1440px]" />
      <GenericButton />
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[calc(56.25%+25px)] not-italic text-[#0f092b] text-[18px] top-[1089px] w-[435px]">
        <p className="mb-0">
          Wir erleben Abenteuer in der Natur, lernen neue Fähigkeiten und
          übernehmen Verantwortung – für uns selbst, unsere Gruppe und die Welt
          um uns herum. Ob beim Zelten, Feuer machen, Wandern oder Helfen in der
          Gemeinschaft: Bei uns geht's um Teamgeist, Mut und Zusammenhalt.
          Gemeinsam entdecken wir, was es heißt, die Welt mit offenen Augen zu
          sehen und sie ein Stück besser zu machen.
        </p>
        <p className="mb-0">&nbsp;</p>
        <p>
          Gemeinsam entdecken wir neue Wege, meistern Herausforderungen und
          wachsen über uns hinaus. Jeder bringt seine Stärken ein – und lernt
          dabei, was es heißt, Teil von etwas Größerem zu sein.
        </p>
      </div>
      <Group5 hoveredImage={hoveredImage} setHoveredImage={setHoveredImage} />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(18.75%+51px)] not-italic text-[#0f092b] text-[48px] text-nowrap top-[919px]">
        Was machen wir als Pfadfinder
      </p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(31.25%+75px)] not-italic text-[#faf4e1] text-[48px] text-nowrap top-[2692px]">
        Unsere Projekte
      </p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[calc(50%-0.5px)] not-italic text-[#0f092b] text-[48px] text-center top-[3588px] translate-x-[-50%] w-[877px]">
        Werde Teil unseres Stammes
      </p>
      <Group6 />
      <Footer onNavigate={onNavigate} />
      <div className="absolute bg-[#d9d9d9] left-[calc(6.25%+36px)] size-[558px] top-[1059px]" />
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
            <span
              className="[text-underline-position:from-font] decoration-solid leading-[normal] text-[#0f092b] text-[16px]"
              href="https://ss"
            >
              Anmeldeformular
            </span>
          </a>
          <span>{` alle wichtigen Infos zu Einstieg, Beitrag und Ansprechpartnern. Füll es einfach aus und komm bei einer unserer Gruppenstunden vorbei – wir heißen dich gerne willkommen.`}</span>
        </p>
      </div>
      <Group11 />
      <Karusell />
      <Group10 />
      <div className="absolute font-['Poppins:Regular',sans-serif] h-[241px] leading-[normal] left-[calc(12.5%+3px)] not-italic text-[#0f092b] text-[16px] top-[1969px] w-[540px]">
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
      <Group />
      <Group1 />
      <Group2 />
      <Group3 />
      <div className="absolute flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[calc(56.25%+106.5px)] not-italic text-[#0f092b] text-[16px] text-center text-nowrap top-[1561px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal]">Lerne mehr</p>
      </div>
    </div>
  );
}
