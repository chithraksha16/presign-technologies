import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Presign Technologies — Services",
};

export default function Home() {
  return (
    <main>
      <section
        className="
          relative
          overflow-hidden
          bg-[#14161a]
          px-6
          py-24
          pb-[88px]
          text-[#ece9e2]

          before:pointer-events-none
          before:absolute
          before:inset-0
          before:bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(20,22,26,0)_0%,#14161a_78%)]
          before:content-['']

          max-[560px]:px-[18px]
          max-[560px]:py-16
        "
      >
        {/* ===================================================== */}
        {/* TECHNICAL BACKGROUND GRID */}
        {/* ===================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-[linear-gradient(rgba(231,229,222,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(231,229,222,0.02)_1px,transparent_1px)]
            bg-[size:48px_48px]
            bg-[position:center_top]
          "
        />

        <div className="relative mx-auto max-w-[1180px]">
          {/* ===================================================== */}
          {/* HEADER */}
          {/* ===================================================== */}

          <div className="mb-16 max-w-[640px]">
            {/* Eyebrow */}

            <div
              className="
                mb-7
                flex
                items-center
                gap-[14px]
                font-mono
                text-[12.5px]
                tracking-[0.02em]
                text-[#93969f]
              "
            >
              <span className="h-px w-5 shrink-0 bg-[#0878DC]" />

              <span className="text-[#93969f]">§03</span>

              <span className="text-[#ece9e2]">What we do</span>
            </div>

            {/* Heading */}

            <h2
              className="
                m-0
                mb-[22px]
                font-sans
                text-[clamp(38px,5.2vw,64px)]
                font-bold
                leading-[1.02]
                tracking-[-0.01em]
                text-[#ece9e2]
              "
            >
              From fabrication to finished industrial solutions.
            </h2>

            {/* Description */}

            <p
              className="
                m-0
                max-w-[54ch]
                text-[16.5px]
                leading-[1.65]
                text-[#93969f]
              "
            >
              From precision sheet metal work to customized industrial
              equipment, Presign Technologies works across multiple
              manufacturing requirements with a focus on practical engineering,
              quality and reliable execution.
            </p>
          </div>

          {/* ===================================================== */}
          {/* SERVICES GRID */}
          {/* ===================================================== */}

          <div
            className="
              grid
              grid-cols-4
              gap-px

              border
              border-[rgba(231,229,222,0.1)]

              bg-[rgba(231,229,222,0.1)]

              [grid-template-areas:'f_f_b_c'_'f_f_d_e'_'g_h_cta_cta']

              max-[860px]:grid-cols-2
              max-[860px]:[grid-template-areas:'f_f'_'b_c'_'d_e'_'g_h'_'cta_cta']

              max-[560px]:grid-cols-1
              max-[560px]:[grid-template-areas:'f'_'b'_'c'_'d'_'e'_'g'_'h'_'cta']
            "
          >
            {/* ================================================= */}
            {/* 01 — FEATURED */}
            {/* ================================================= */}

            <div
              className="
                group
                relative
                flex
                min-h-[430px]
                flex-col
                overflow-hidden

                bg-[#1b1e24]

                p-[34px_32px_32px]

                transition-colors
                duration-[220ms]

                hover:bg-[#20242b]

                [grid-area:f]

                max-[860px]:min-h-[360px]
                max-[860px]:p-[28px_26px_26px]

                max-[560px]:min-h-[330px]
                max-[560px]:p-[28px_20px]
              "
            >
              {/* Top registration mark */}

              <span
                className="
                  pointer-events-none
                  absolute
                  left-[10px]
                  top-[10px]
                  h-3
                  w-3
                  border-l-[1.5px]
                  border-t-[1.5px]
                  border-[#0878DC]
                  opacity-0
                  transition-opacity
                  duration-[220ms]
                  group-hover:opacity-100
                "
              />

              {/* Bottom registration mark */}

              <span
                className="
                  pointer-events-none
                  absolute
                  bottom-[10px]
                  right-[10px]
                  h-3
                  w-3
                  border-b-[1.5px]
                  border-r-[1.5px]
                  border-[#0878DC]
                  opacity-0
                  transition-opacity
                  duration-[220ms]
                  group-hover:opacity-100
                "
              />

              {/* Code */}

              <div className="mb-0 flex items-start justify-between">
                <span
                  className="
                    font-mono
                    text-xs
                    tracking-[0.02em]
                    text-[#93969f]
                  "
                >
                  P.01 / 07
                </span>
              </div>

              {/* Featured content */}

              <div className="mt-auto">
                {/* Icon */}

                <div className="mb-2 h-14 w-14 shrink-0 text-[#6c8ba0]">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-full w-full"
                  >
                    <rect x="7" y="16" width="22" height="15" />
                    <rect x="11" y="11" width="22" height="15" />

                    <line x1="11" y1="11" x2="7" y2="16" />
                    <line x1="33" y1="11" x2="29" y2="16" />
                    <line x1="33" y1="26" x2="29" y2="31" />
                  </svg>
                </div>

                {/* Title */}

                <h3
                  className="
                    m-0
                    mb-[14px]
                    font-sans
                    text-[29px]
                    font-bold
                    leading-[1.18]
                    tracking-[-0.005em]
                    text-[#ece9e2]

                    max-[860px]:text-[25px]
                  "
                >
                  Sheet Metal Components
                </h3>

                {/* Description */}

                <p
                  className="
                    m-0
                    max-w-[34ch]
                    text-[15px]
                    leading-[1.58]
                    text-[#93969f]
                  "
                >
                  Design and manufacture of sheet metal components for
                  industrial applications, with solutions tailored to specific
                  dimensional and functional requirements.
                </p>
              </div>
            </div>

            {/* ================================================= */}
            {/* 02 — LASER CUTTING & BENDING */}
            {/* ================================================= */}

            <ServiceCard
              area="b"
              code="P.02"
              title="Laser Cutting & Bending"
              description="Laser cutting and bending job work for accurate, efficient and application-specific sheet metal fabrication."
            >
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                <line x1="8" y1="8" x2="22" y2="22" />
                <line x1="22" y1="22" x2="22" y2="33" />

                <circle
                  cx="22"
                  cy="22"
                  r="1.6"
                  fill="currentColor"
                  stroke="none"
                />

                <line x1="27" y1="12" x2="31" y2="8" />
                <line x1="30" y1="17" x2="34" y2="15" />
              </svg>
            </ServiceCard>

            {/* ================================================= */}
            {/* 03 — STRUCTURAL FABRICATION */}
            {/* ================================================= */}

            <ServiceCard
              area="c"
              code="P.03"
              title="Structural Fabrication"
              description="Fabrication of structural components and assemblies designed to meet the requirements of industrial applications."
            >
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                <path d="M7 31 L20 9 L33 31 Z" />
                <line x1="13.5" y1="19" x2="26.5" y2="19" />
              </svg>
            </ServiceCard>

            {/* ================================================= */}
            {/* 04 — PHARMA COMPONENTS */}
            {/* ================================================= */}

            <ServiceCard
              area="d"
              code="P.04"
              title="Pharma Components"
              description="Manufacture and supply of components for pharmaceutical applications, supporting specialized industrial requirements."
            >
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                <rect x="15" y="8" width="10" height="24" rx="3" />

                <line x1="17.5" y1="8" x2="17.5" y2="4" />
                <line x1="22.5" y1="8" x2="22.5" y2="4" />

                <line x1="15" y1="4" x2="25" y2="4" />
                <line x1="15" y1="20" x2="25" y2="20" />
              </svg>
            </ServiceCard>

            {/* ================================================= */}
            {/* 05 — MATERIAL HANDLING EQUIPMENT */}
            {/* ================================================= */}

            <ServiceCard
              area="e"
              code="P.05"
              title="Material Handling Equipment"
              description="Design and manufacture of material handling equipment focused on practical movement, handling and operational requirements."
            >
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                <rect x="8" y="19" width="14" height="11" />

                <line x1="22" y1="24" x2="32" y2="24" />
                <line x1="32" y1="24" x2="32" y2="30" />

                <circle cx="12" cy="33" r="2.2" />
                <circle cx="20" cy="33" r="2.2" />

                <path d="M17 19 L17 10 L26 15 Z" />
              </svg>
            </ServiceCard>

            {/* ================================================= */}
            {/* 06 — CONVEYORS */}
            {/* ================================================= */}

            <ServiceCard
              area="g"
              code="P.06"
              title="Conveyors"
              description="Design and manufacture of conveyor systems for industrial material movement and handling applications."
            >
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                <rect x="6" y="15" width="28" height="9" rx="1" />

                <circle cx="12" cy="29" r="2.4" />
                <circle cx="20" cy="29" r="2.4" />
                <circle cx="28" cy="29" r="2.4" />

                <line
                  x1="10"
                  y1="19.5"
                  x2="30"
                  y2="19.5"
                  strokeDasharray="2 3"
                />
              </svg>
            </ServiceCard>

            {/* ================================================= */}
            {/* 07 — JIGS & FIXTURES */}
            {/* ================================================= */}

            <ServiceCard
              area="h"
              code="P.07"
              title="Jigs & Fixtures"
              description="Design and manufacture of customized jigs and fixtures to support accurate and efficient manufacturing processes."
            >
              <svg
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-full w-full"
              >
                <path d="M10 10 L10 16 L16 16" />
                <path d="M30 10 L30 16 L24 16" />
                <path d="M10 30 L10 24 L16 24" />
                <path d="M30 30 L30 24 L24 24" />

                <circle cx="20" cy="20" r="2.4" />
              </svg>
            </ServiceCard>

            {/* ================================================= */}
            {/* CTA */}
            {/* ================================================= */}

            <div
              className="
                flex
                items-center
                justify-between

                bg-[#1b1e24]

                p-[24px_30px]

                [grid-area:cta]

                max-[560px]:flex-col
                max-[560px]:items-start
                max-[560px]:gap-4
              "
            >
              <span
                className="
                  font-sans
                  text-[19px]
                  font-semibold
                  text-[#ece9e2]
                "
              >
                Explore the full capability list
              </span>

              <a
                href="#"
                className="
                  inline-flex
                  items-center
                  gap-2.5

                  border
                  border-[rgba(231,229,222,0.22)]

                  px-4
                  py-2.5

                  font-mono
                  text-[13px]
                  tracking-[0.01em]
                  text-[#0878DC]

                  no-underline

                  transition
                  duration-200

                  hover:translate-x-[3px]
                  hover:border-[#0878DC]
                "
              >
                View all services

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[14px] w-[14px]"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ========================================================= */
/* SERVICE CARD COMPONENT */
/* ========================================================= */

type ServiceCardProps = {
  area: string;
  code: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

function ServiceCard({
  area,
  code,
  title,
  description,
  children,
}: ServiceCardProps) {
  return (
    <div
      style={{ gridArea: area }}
      className="
        group
        relative
        flex
        min-h-[215px]
        flex-col
        overflow-hidden

        bg-[#1b1e24]

        p-[28px_26px_26px]

        transition-colors
        duration-[220ms]

        hover:bg-[#20242b]

        max-[560px]:min-h-[190px]
        max-[560px]:p-6
      "
    >
      {/* Top registration mark */}

      <span
        className="
          pointer-events-none
          absolute
          left-[10px]
          top-[10px]
          h-3
          w-3
          border-l-[1.5px]
          border-t-[1.5px]
          border-[#0878DC]
          opacity-0
          transition-opacity
          duration-[220ms]
          group-hover:opacity-100
        "
      />

      {/* Bottom registration mark */}

      <span
        className="
          pointer-events-none
          absolute
          bottom-[10px]
          right-[10px]
          h-3
          w-3
          border-b-[1.5px]
          border-r-[1.5px]
          border-[#0878DC]
          opacity-0
          transition-opacity
          duration-[220ms]
          group-hover:opacity-100
        "
      />

      {/* Top */}

      <div className="mb-[22px] flex items-start justify-between">
        <span
          className="
            font-mono
            text-xs
            tracking-[0.02em]
            text-[#93969f]
          "
        >
          {code}
        </span>

        <div className="h-[34px] w-[34px] shrink-0 text-[#6c8ba0]">
          {children}
        </div>
      </div>

      {/* Title */}

      <h3
        className="
          m-0
          mb-2.5
          font-sans
          text-[21px]
          font-bold
          leading-[1.18]
          tracking-[-0.005em]
          text-[#ece9e2]
        "
      >
        {title}
      </h3>

      {/* Description */}

      <p
        className="
          m-0
          max-w-[42ch]
          text-sm
          leading-[1.58]
          text-[#93969f]
        "
      >
        {description}
      </p>
    </div>
  );
}