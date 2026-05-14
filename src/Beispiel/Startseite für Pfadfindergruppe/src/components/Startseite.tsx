import svgPaths from "../imports/svg-62ea4c6g79";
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
} from "../imports/svg-wm6gb";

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

function Header() {
  return (
    <header className="relative bg-[#faf4e1] h-[75px] w-full border-b border-[#0f092b]">
      <div className="absolute left-[90px] top-[12.8px] h-[49.763px] w-[40.522px]">
        <img
          alt="DPSG-Phoenix Logo"
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgPhxLogoTransparent1}
        />
      </div>
      <div className="absolute left-[140.52px] top-[7px] flex items-center h-[61.285px]">
        <p className="font-bold text-[24px] text-[#0f092b] leading-[32px]">
          DPSG-Phoenix
        </p>
      </div>
      <nav className="absolute right-[90px] top-[9px] flex gap-[25px] items-center">
        <p className="text-[16px] text-[#0f092b] font-semibold cursor-pointer hover:opacity-70">
          Wer wir sind
        </p>
        <p className="text-[16px] text-[#0f092b] font-semibold cursor-pointer hover:opacity-70">
          Unsere Gruppen
        </p>
        <p className="text-[16px] text-[#0f092b] font-semibold cursor-pointer hover:opacity-70">
          Unsere Abenteuer
        </p>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-[#221872] h-[844px] w-full overflow-hidden">
      <div className="absolute inset-0 bg-[#221872] opacity-90" />

      {/* Hero Text */}
      <div className="absolute left-[125px] top-[172px] z-10">
        <h1 className="font-bold text-[96px] text-[#faf4e1] leading-[120px] mb-0">
          <div>Wachse</div>
          <div>
            <span>im </span>
            <span className="text-[#ffa352]">Team</span>
          </div>
          <div>
            <span>und im </span>
            <span className="text-[#7ae689]">Tun</span>
          </div>
        </h1>
        <p className="text-[24px] text-white leading-normal mt-[229px] w-[370px]">
          Werde Teil unserer Abenteuer
        </p>
      </div>

      {/* Hero Images */}
      <div className="absolute right-[39px] top-[112px] h-[550.586px] w-[412.939px]">
        <div
          className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[15px_81px] mask-size-[398px_420.148px]"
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

      <div className="absolute right-[23.8px] top-[457.43px] h-[419.199px] w-[314.399px]">
        <div
          className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[15.199px_83.977px] mask-size-[286px_301.916px]"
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

      <div className="absolute right-[210.75px] top-[496.44px] h-[294.878px] w-[393.298px]">
        <div
          className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[82.253px_-2.991px] mask-size-[285px_300.86px]"
          style={{ maskImage: `url('${imgDsc000501}')` }}
        >
          <img
            alt=""
            className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
            src={imgDsc502}
          />
        </div>
      </div>

      <div className="absolute right-[78.62px] top-[553.06px] h-[189.821px] w-[253.095px]">
        <div
          className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[31.381px_-2.604px] mask-size-[185px_195.295px]"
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
    </section>
  );
}

function AboutSection() {
  return (
    <section className="relative bg-gradient-to-b from-[#faf4e1] to-[rgba(255,239,189,0.7)] border border-[#0f092b] py-[74px]">
      <div className="max-w-[1260px] mx-auto px-[90px]">
        <h2 className="font-bold text-[48px] text-[#0f092b] mb-[60px]">
          Was machen wir als Pfadfinder
        </h2>

        <div className="grid grid-cols-2 gap-[60px]">
          <div className="bg-[#d9d9d9] w-[558px] h-[558px]"></div>

          <div className="text-[18px] text-[#0f092b] leading-normal">
            <p className="mb-4">
              Wir erleben Abenteuer in der Natur, lernen neue Fähigkeiten und
              übernehmen Verantwortung – für uns selbst, unsere Gruppe und die
              Welt um uns herum. Ob beim Zelten, Feuer machen, Wandern oder
              Helfen in der Gemeinschaft: Bei uns geht's um Teamgeist, Mut und
              Zusammenhalt. Gemeinsam entdecken wir, was es heißt, die Welt mit
              offenen Augen zu sehen und sie ein Stück besser zu machen.
            </p>
            <p>
              Gemeinsam entdecken wir neue Wege, meistern Herausforderungen und
              wachsen über uns hinaus. Jeder bringt seine Stärken ein – und
              lernt dabei, was es heißt, Teil von etwas Größerem zu sein.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function GroupsSection() {
  return (
    <section className="relative bg-gradient-to-b from-[rgba(255,239,189,0.7)] to-[#faf4e1] py-[54px]">
      <div className="max-w-[1260px] mx-auto px-[90px]">
        <h2 className="font-bold text-[48px] text-[#0f092b] mb-[60px]">
          Für wen ist das
        </h2>

        <div className="grid grid-cols-2 gap-[60px]">
          <div className="text-[16px] text-[#0f092b] leading-normal">
            <p className="mb-4">
              Hier finden alle ihren Platz, die Abenteuer erleben, Werte stärken
              und gemeinsam wachsen möchten. Die Inhalte richten sich an
              neugierige Einsteiger, die erste Schritte im Pfadfinden gehen
              wollen, ebenso wie an erfahrene Mitglieder, die neue
              Herausforderungen suchen.
            </p>
            <p className="mb-[60px]">
              Auch Eltern und Unterstützer erhalten einen Einblick, wie das
              Pfadfinderprogramm Persönlichkeitsentwicklung, Verantwortung und
              soziales Miteinander fördert.
            </p>

            <button className="bg-[#7ae689] text-[#0f092b] font-medium px-[32px] h-[48px] rounded-[5px] hover:opacity-90">
              Mehr erfahren
            </button>
          </div>

          <div className="space-y-[40px]">
            {/* Wölflinge */}
            <div className="bg-[#f3ae69] rounded-[5px] h-[113px] flex items-center p-[15px] relative">
              <div className="bg-[#faf4e1] rounded-[5px] w-[84px] h-[84px] flex items-center justify-center">
                <img
                  alt="Wölflinge"
                  className="size-[48px] object-cover"
                  src={imgImage5}
                />
              </div>
              <div className="ml-[37px]">
                <p className="font-semibold text-[18px] text-[#4b231d]">
                  Wölflinge
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  6-10 Jährige
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  Di. 17:00 - 18:30
                </p>
              </div>
            </div>

            {/* Jungpfadfinder */}
            <div className="bg-[#6fb3dd] rounded-[5px] h-[113px] flex items-center p-[15px] relative">
              <div className="bg-[#faf4e1] rounded-[5px] w-[84px] h-[84px] flex items-center justify-center">
                <img
                  alt="Jungpfadfinder"
                  className="size-[48px] object-cover"
                  src={imgImage8}
                />
              </div>
              <div className="ml-[37px]">
                <p className="font-semibold text-[18px] text-[#4b231d]">
                  Jungpfadfinder
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  10-14 Jährige
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  Mi. 17:00 - 18:30
                </p>
              </div>
            </div>

            {/* Pfadfinder */}
            <div className="bg-[#8fd59e] rounded-[5px] h-[113px] flex items-center p-[15px] relative">
              <div className="bg-[#faf4e1] rounded-[5px] w-[84px] h-[84px] flex items-center justify-center">
                <svg
                  className="w-[48px] h-[48px]"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <g clipPath="url(#tree-clip)">
                    <path
                      d="M14 41H34"
                      stroke="black"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                    />
                    <path
                      d="M24 7L18 20H21L16 32H32L27 20H30L24 7Z"
                      stroke="black"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                    />
                    <path
                      d="M24 32V41"
                      stroke="black"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                    />
                  </g>
                  <defs>
                    <clipPath id="tree-clip">
                      <rect width="48" height="48" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="ml-[37px]">
                <p className="font-semibold text-[18px] text-[#4b231d]">
                  Pfadfinder
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  13-16 Jährige
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  Mi. 19:00 - 20:30
                </p>
              </div>
            </div>

            {/* Rover */}
            <div className="bg-[#ef5c5c] rounded-[5px] h-[113px] flex items-center p-[15px] relative">
              <div className="bg-[#faf4e1] rounded-[5px] w-[84px] h-[84px] flex items-center justify-center">
                <img
                  alt="Rover"
                  className="size-[48px] object-cover"
                  src={imgImage7}
                />
              </div>
              <div className="ml-[37px]">
                <p className="font-semibold text-[18px] text-[#4b231d]">
                  Rover
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  Ü16 Jährige
                </p>
                <p className="font-medium text-[16px] text-[#4b231d]">
                  Di. 19:00 - 20:30
                </p>
              </div>
            </div>

            <button className="bg-[#ffa352] text-[#0f092b] font-medium px-[32px] h-[48px] rounded-[7px] hover:opacity-90">
              Lerne mehr
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="relative bg-[rgba(50,37,109,0.9)] py-[91px]">
      <div className="max-w-[1260px] mx-auto px-[90px]">
        <h2 className="font-bold text-[48px] text-[#faf4e1] mb-[124px] text-center">
          Unsere Projekte
        </h2>

        <div className="relative h-[427px] flex items-center justify-center">
          {/* Carousel Container */}
          <div className="bg-[#463a79] rounded-[5px] w-[539px] h-[427px] flex items-center justify-center">
            <div
              className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[30.793px_141.418px] mask-size-[537.162px_426.536px]"
              style={{ maskImage: `url('${imgShirt}')` }}
            >
              <img
                alt=""
                className="w-full h-full object-cover rounded-[5px]"
                src={imgShirt1}
              />
            </div>
          </div>

          {/* Left Image */}
          <div className="absolute left-0 top-[79px] w-[276px] h-[367px]">
            <div
              className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_8px] mask-size-[277px_347.99px]"
              style={{ maskImage: `url('${imgStapel}')` }}
            >
              <img
                alt=""
                className="w-full h-full object-cover"
                src={imgStapel1}
              />
            </div>
          </div>

          {/* Right Image */}
          <div className="absolute right-0 top-[78px] w-[255px] h-[348px]">
            <div
              className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.692px] mask-size-[255.266px_347.875px]"
              style={{
                maskImage: `url('${imgWhatsAppImage20251023At0754243B93Df583}')`,
              }}
            >
              <img
                alt=""
                className="w-full h-full object-cover"
                src={imgWhatsAppImage20251023At0754243B93Df582}
              />
            </div>
          </div>

          {/* Navigation Arrows */}
          <button className="absolute left-[117px] top-1/2 -translate-y-1/2 w-[86px] h-[86px] rounded-full bg-[#7ae689] flex items-center justify-center hover:opacity-90">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path
                d="M15 18L9 12L15 6"
                stroke="#0F092B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button className="absolute right-[116px] top-1/2 -translate-y-1/2 w-[86px] h-[86px] rounded-full bg-[#7ae689] flex items-center justify-center hover:opacity-90">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path
                d="M9 18L15 12L9 6"
                stroke="#0F092B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex justify-center mt-[88px]">
          <button className="bg-[#7ae689] text-[#0f092b] font-medium px-[32px] h-[48px] rounded-[5px] hover:opacity-90">
            Alle unsere Projekte
          </button>
        </div>
      </div>
    </section>
  );
}

function JoinSection() {
  return (
    <section className="relative bg-[#faf4e1] py-[128px]">
      <div className="max-w-[1260px] mx-auto px-[90px]">
        <h2 className="font-bold text-[48px] text-[#0f092b] text-center mb-[138px] max-w-[877px] mx-auto">
          Werde Teil unseres Stammes
        </h2>

        <div className="text-[16px] text-[#0f092b] leading-normal max-w-[808px] mx-auto mb-[92px]">
          <p className="mb-4">
            Du suchst ein Umfeld, in dem Abenteuer, Gemeinschaft und
            Verantwortung zusammengehören? Bei uns findest du Freundschaften,
            die bleiben, Aktivitäten, die dich fordern, und Erfahrungen, die
            dich wachsen lassen. Ob du gerne draußen unterwegs bist, neue
            Fähigkeiten lernen willst oder einfach eine Gruppe suchst, in der du
            du selbst sein kannst – wir freuen uns über jedes neue Mitglied, das
            unseren Stamm bereichert.
          </p>
          <p>
            Wenn du neugierig geworden bist und den nächsten Schritt gehen
            möchtest, findest du in unserem{" "}
            <a
              href="https://ss"
              className="underline cursor-pointer hover:opacity-70"
            >
              Anmeldeformular
            </a>{" "}
            alle wichtigen Infos zu Einstieg, Beitrag und Ansprechpartnern. Füll
            es einfach aus und komm bei einer unserer Gruppenstunden vorbei –
            wir heißen dich gerne willkommen.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="relative bg-[#faf4e1] pb-[110px]">
      <div className="max-w-[1260px] mx-auto px-[90px]">
        <div className="bg-[rgba(169,227,177,0.4)] rounded-[10px] p-[46px] grid grid-cols-2 gap-[52px]">
          <div className="space-y-[69px]">
            {/* E-Mail */}
            <div className="flex items-start gap-[27px]">
              <div className="bg-[#ffdea8] rounded-[5px] size-[70px] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-[39px] h-[28px]"
                  fill="none"
                  viewBox="0 0 39 28"
                >
                  <path d={svgPaths.p91cd00} fill="#4D3EC3" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-[16px] text-[#0f092b] mb-2">
                  E-Mail
                </p>
                <p className="text-[16px] text-[#0f092b]">
                  vorstand@dpsg-phoenix.de
                </p>
              </div>
            </div>

            {/* Adresse */}
            <div className="flex items-start gap-[27px]">
              <div className="bg-[#ffdea8] rounded-[5px] size-[70px] flex items-center justify-center flex-shrink-0">
                <svg className="size-[46px]" fill="none" viewBox="0 0 46 46">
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
              <div>
                <p className="font-semibold text-[16px] text-[#0f092b] mb-2">
                  Adresse
                </p>
                <p className="text-[16px] text-[#0f092b]">
                  Johann-Georg-Straße 8<br />
                  107009 Berlin
                </p>
              </div>
            </div>

            {/* Öffnungszeiten */}
            <div className="flex items-start gap-[27px]">
              <div className="bg-[#ffdea8] rounded-[5px] size-[70px] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-[40px] h-[40px]"
                  fill="none"
                  viewBox="0 0 40 40"
                >
                  <g>
                    <path d={svgPaths.p14045980} fill="#4D3EC3" />
                    <path d={svgPaths.p1d2dfe00} fill="#4D3EC3" />
                  </g>
                </svg>
              </div>
              <div>
                <p className="font-semibold text-[16px] text-[#0f092b] mb-2">
                  Öffnungszeiten
                </p>
                <p className="text-[16px] text-[#0f092b]">
                  Di. 17:00 - 18:30
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;19:00 - 20:30
                  <br />
                  Mi. 17:00 - 18:30
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;19:00 - 20:30
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              alt="Karte"
              className="w-full h-[406px] object-cover rounded-[5px] border-[5px] border-[#4d3ec3]"
              src={imgRectangle83}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3c3753] py-[62px]">
      <div className="max-w-[1260px] mx-auto px-[90px]">
        <div className="grid grid-cols-3 gap-[60px]">
          {/* Logo */}
          <div className="flex flex-col items-center justify-center">
            <svg
              className="w-[97.467px] h-[123.641px]"
              fill="none"
              viewBox="0 0 99 125"
            >
              <g>
                <path
                  d={svgPaths.p4b5b3f0}
                  fill="#FFA352"
                  stroke="#FFA352"
                  strokeMiterlimit="10"
                />
                <path
                  d={svgPaths.p17c80c00}
                  fill="#FFA352"
                  stroke="#FFA352"
                  strokeMiterlimit="10"
                />
                <path
                  d={svgPaths.p1f583a00}
                  fill="#FFA352"
                  stroke="#FFA352"
                  strokeMiterlimit="10"
                />
                <path
                  d={svgPaths.pe9ba680}
                  fill="#FFA352"
                  stroke="#FFA352"
                  strokeMiterlimit="10"
                />
                <path
                  d={svgPaths.p2e353870}
                  fill="#FFA352"
                  stroke="#FFA352"
                  strokeMiterlimit="10"
                />
              </g>
            </svg>
          </div>

          {/* Weiterführende Links */}
          <div>
            <p className="text-[16px] text-white mb-4">Weiterführende Links</p>
            <div className="space-y-2 text-[18px]">
              <p className="text-[rgba(250,244,225,0.6)]">Rechtliches</p>
              <p className="text-[rgba(255,255,255,0.6)] cursor-pointer hover:opacity-70">
                Ruesthaus.de
              </p>
              <p className="text-[rgba(255,255,255,0.6)] cursor-pointer hover:opacity-70">
                dpsg-berlin.de
              </p>
              <p className="text-[rgba(250,244,225,0.6)] cursor-pointer hover:opacity-70">
                dpsg.de
              </p>
              <p className="text-[rgba(250,244,225,0.6)] cursor-pointer hover:opacity-70">
                Jugend-netz.de
              </p>
            </div>
          </div>

          {/* Unterlagen */}
          <div>
            <p className="text-[16px] text-white mb-4">Unterlagen</p>
            <div className="space-y-2 text-[18px] text-[rgba(251,249,237,0.5)]">
              <p className="cursor-pointer hover:opacity-70">Anmeldeformular</p>
              <p className="cursor-pointer hover:opacity-70">
                Lastschriftmandat
              </p>
              <p className="cursor-pointer hover:opacity-70">
                Sommerlager Packliste
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Startseite() {
  return (
    <div className="bg-[#faf4e1] min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <GroupsSection />
      <ProjectsSection />
      <JoinSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
