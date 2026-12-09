import Image from "next/image";
import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stages = [
  "Problem identification",
  "Investigations of related ideas",
  "Generation of possible solutions",
  "Development of the chosen idea",
  "Presentation of the final solution",
  "Evaluation and recommendations",
];

export default function HomePage() {
  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-[#F5F5F5] text-[#000000] selection:bg-[#00FF40] selection:text-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 z-0 size-56 rotate-6 border-[3px] border-[#000000] bg-[#40E0D0] shadow-[8px_8px_0_#000000] sm:-top-32 sm:right-8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 z-0 size-48 -rotate-6 border-[3px] border-[#000000] bg-[#00FF40] shadow-[8px_8px_0_#000000]"
      />

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-12">
        <header className="mt-4 flex h-[76px] shrink-0 items-center justify-center border-[3px] border-[#000000] bg-[#FF5E0E] shadow-[6px_6px_0_#000000] sm:h-20">
          <div
            className="inline-flex items-center gap-2.5 text-[#000000] no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FF5E0E]"
            aria-label="Excelsior home"
          >
            <Image
              className="size-9 drop-shadow-[2px_2px_0_#FFFFFF]"
              src="/excelsior-rocket.svg"
              alt=""
              width={38}
              height={38}
              priority
            />
            <span className="text-xl font-black tracking-[-0.03em]">
              Project Excelsior
            </span>
          </div>
        </header>

        <section
          className="mt-10 flex flex-col items-center border-[3px] border-[#000000] bg-[#0000B8] px-5 pt-10 pb-10 text-center text-white shadow-[8px_8px_0_#000000] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:ease-out sm:mt-12 sm:px-10 sm:pt-12 lg:pt-14"
          id="home"
          aria-labelledby="hero-title"
        >

          <h1
            className="max-w-[16ch] text-[clamp(2.5rem,8.6vw,6rem)] leading-[0.92] font-black tracking-[-0.04em] text-balance"
            id="hero-title"
          >
            Big ideas begin
            <br />
            <span className="bg-[#00FF40] px-2 text-[#000000]">close to home.</span>
          </h1>

          <p className="mt-6 max-w-[58ch] text-[0.98rem] leading-7 text-white text-pretty sm:text-lg sm:leading-8">
            Excelsior is an AI agent that helps you turn knowledge, stories and
            skills in your community into a complete school project, from the
            first problem to the final presentation.
          </p>

          <Button
            size="lg"
            className="mt-7 h-12 gap-3 rounded-none border-[3px] border-[#000000] bg-[#FF5E0E] px-5 text-base font-black text-black shadow-[5px_5px_0_#000000] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FF5E0E] hover:shadow-[7px_7px_0_#000000] focus-visible:ring-4 focus-visible:ring-[#00FF40]"
          >
            Start a project
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </section>

        <section
          aria-label="Illustrative six-stage project outline"
          className="mx-auto p-6 mt-12 w-full max-w-4xl scroll-mt-8 sm:mt-16 lg:mt-20"
          id="project-preview"
        >
          <Card className="gap-0 rounded-none border-[3px] border-[#000000] bg-[#FFFFFF] py-0 text-[#000000] shadow-[8px_8px_0_#000000] [--card-spacing:--spacing(5)]">
            <CardHeader className="flex flex-col items-start justify-between gap-3 border-b-[3px] border-[#000000] bg-[#40E0D0] px-5 py-5 sm:flex-row sm:items-center sm:gap-4 sm:px-7">
              <div>
                <h2 className="mt-1 text-xl leading-tight font-black tracking-[-0.025em] sm:text-2xl">
                  One idea. Six clear stages.
                </h2>
              </div>
              <span className="inline-flex shrink-0 border-[2px] border-[#000000] bg-[#00FF40] px-3 py-1.5 text-[0.65rem] leading-4 font-black text-[#000000] sm:text-xs">
                Sample outline
              </span>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-6 px-5 py-5 sm:px-7 sm:py-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
              <div className="min-w-0 border-[3px] border-[#000000] bg-[#F5F5F5] p-4 shadow-[5px_5px_0_#0000B8] md:py-5">
                <h3 className="mt-2 max-w-[13ch] text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.02] font-black tracking-[-0.04em] text-balance">
                  Keeping local seed knowledge alive
                </h3>
                <p className="mt-3 max-w-[34ch] text-sm leading-6 text-[#353839]">
                  A sample starting point inspired by knowledge shared across
                  generations.
                </p>
              </div>

              <ol className="m-0 grid list-none p-0">
                {stages.map((stage, index) => (
                  <li
                    className="grid min-h-11 grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-2 border-b-2 border-[#000000] text-sm leading-5 text-[#353839] first:border-t-2 sm:text-[0.94rem]"
                    key={stage}
                  >
                    <span className="flex size-8 items-center justify-center border-2 border-[#000000] bg-[#FF5E0E] text-[0.68rem] font-black tracking-[0.04em] text-[#000000]">
                      0{index + 1}
                    </span>
                    <span>{stage}</span>
                  </li>
                ))}
              </ol>
            </CardContent>

            <CardFooter className="border-t-[3px] border-[#000000] bg-[#F5F5F5] px-5 py-3 text-xs leading-5 text-[#353839] sm:px-7">
              Illustrative sample · Your project begins with your own idea.
            </CardFooter>
          </Card>
        </section>
      </div>
    </main>
  );
}
