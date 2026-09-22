import { Button } from "@/components";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#131316] px-6 py-20">
      {/* Ambient purple glow — top left */}
      <div
        className="pointer-events-none absolute -left-32 -top-56 h-[600px] w-[600px] rounded-full bg-[#6D3BD7] opacity-[0.15] blur-[60px]"
        aria-hidden="true"
      />

      {/* Ambient blue glow — bottom right */}
      <div
        className="pointer-events-none absolute -bottom-28 -right-32 h-[500px] w-[500px] rounded-full bg-[#ADC6FF] opacity-[0.10] blur-[50px]"
        aria-hidden="true"
      />

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-100"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(255,255,255,0.02) 2.5%,
              transparent 2.5%
            ),
            linear-gradient(
              180deg,
              rgba(255,255,255,0.02) 2.5%,
              transparent 2.5%
            )
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Main glass card */}
      <section
        className="
          relative z-10
          flex w-full max-w-[768px]
          flex-col items-center
          rounded-[24px]
          border border-white/10
          bg-[rgba(24,24,27,0.60)]
          px-6 py-16
          text-center
          shadow-[inset_1px_1px_0px_1px_rgba(255,255,255,0.15)]
          backdrop-blur-[10px]
          sm:px-12
          md:h-[544px]
          md:px-20
          md:py-20
        "
      >
        {/* 404 Header */}
        <div className="relative">
          <h1
            className="
              font-['Plus_Jakarta_Sans']
              text-[72px]
              font-extrabold
              leading-[80px]
              tracking-[-2.88px]
              text-transparent
              bg-gradient-to-br
              from-[#D0BCFF]
              to-[#6D3BD7]
              bg-clip-text
              drop-shadow-[0_0_40px_rgba(208,188,255,0.30)]
            "
          >
            404
          </h1>

          {/* Broken/hidden icon */}
          <div
            className="
              absolute
              -right-8
              -top-4
              flex
              h-[41px]
              w-[41px]
              items-center
              justify-center
              opacity-60
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-[41px] w-[41px]"
            >
              <path
                d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Z"
                fill="#D0BCFF"
              />
              <path
                d="M8.2 8.2L15.8 15.8M15.8 8.2L8.2 15.8"
                stroke="#131316"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M3 3L21 21"
                stroke="#131316"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="mt-8 flex flex-col items-center">
          <h2
            className="
              max-w-[606px]
              font-['Plus_Jakarta_Sans']
              text-[28px]
              font-bold
              leading-[40px]
              tracking-[-0.64px]
              text-[#E4E1E6]
              sm:text-[32px]
            "
          >
            Looks like this page went somewhere else.
          </h2>

          <p
            className="
              mt-7
              max-w-[512px]
              font-['Plus_Jakarta_Sans']
              text-[17px]
              font-medium
              leading-7
              text-[#CBC3D7]
              sm:text-[18px]
            "
          >
            The digital coordinates you entered lead to an uncharted sector of
            our network. Let&apos;s get you back on the right trajectory.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row ">
          <Button
            href="/"
            leftIcon={<ArrowLeft className="size-4" />}
            radius="full"
          >
            Back Home
          </Button>

          <Button
            href="/services"
            variant="secondary"
            rightIcon={<ArrowRight className="size-4" />}
            radius="full"
          >
            Explore Services
          </Button>
        </div>
      </section>
    </main>
  );
}
