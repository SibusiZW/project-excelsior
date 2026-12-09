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
    <main className="relative isolate min-h-svh overflow-hidden bg-[#0000B8] text-white selection:bg-[#00FF40] selection:text-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-72 -right-64 z-0 size-[42rem] rounded-full border border-white/15 shadow-[0_0_0_4rem_rgba(64,224,208,0.07),0_0_0_9rem_rgba(255,94,14,0.04)] sm:-top-[30rem] sm:-right-56"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[28rem] -left-64 z-0 size-[40rem] rounded-full border border-white/10 shadow-[0_0_0_5rem_rgba(0,255,64,0.04)]"
      />

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-12">
        <header className="flex h-[76px] shrink-0 items-center justify-center sm:h-20">
          <a
            className="inline-flex items-center gap-2.5 rounded-md text-white no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0000B8]"
            href="#home"
            aria-label="Excelsior home"
          >
            <Image
              className="size-9"
              src="/excelsior-rocket.svg"
              alt=""
              width={38}
              height={38}
              priority
            />
            <span className="text-xl font-semibold tracking-[-0.035em]">
              excelsior
            </span>
          </a>
        </header>

        <section
          className="flex flex-col items-center pt-8 text-center sm:pt-12 lg:pt-14"
          id="home"
          aria-labelledby="hero-title"
        >
          <p className="mb-5 inline-flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.1em] text-white/85 uppercase sm:text-xs">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#00FF40] shadow-[0_0_0_4px_rgba(0,255,64,0.14)]"
            />
            Heritage Based Curriculum · School projects
          </p>

          <h1
            className="max-w-[12ch] text-[clamp(3.25rem,8.6vw,7rem)] leading-[0.92] font-semibold tracking-[-0.055em] text-balance"
            id="hero-title"
          >
            Big ideas begin
            <br />
            <span className="text-[#40E0D0]">close to home.</span>
          </h1>

          <p className="mt-6 max-w-[58ch] text-[0.98rem] leading-7 text-white/85 text-pretty sm:text-lg sm:leading-8">
            Excelsior is an AI agent that helps you turn knowledge, stories and
            skills in your community into a complete school project, from the
            first problem to the final presentation.
          </p>

          <Button
            render={<a href="#project-preview" />}
            size="lg"
            className="mt-7 h-12 gap-3 rounded-md border-[#FF5E0E] bg-[#FF5E0E] px-5 text-base font-semibold text-black shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FF5E0E] hover:shadow-[0_12px_28px_rgba(0,0,0,0.24)] focus-visible:ring-4 focus-visible:ring-[#00FF40]/70"
          >
            Start a project
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>

          <p className="mt-3 text-xs leading-5 text-white/75 sm:text-sm">
            Built for students. Rooted in local knowledge.
          </p>
        </section>

        <section
          aria-label="Illustrative six-stage project outline"
          className="mx-auto mt-12 w-full max-w-4xl scroll-mt-8 sm:mt-16 lg:mt-20"
          id="project-preview"
        >
          <Card className="gap-0 rounded-2xl bg-[#F5F5F5] py-0 text-[#000000] shadow-[0_24px_72px_rgba(0,0,0,0.22)] ring-1 ring-white/40 [--card-spacing:--spacing(5)]">
            <CardHeader className="flex items-center justify-between gap-4 border-b border-[#353839]/15 px-5 py-5 sm:px-7">
              <div>
                <p className="text-[0.65rem] leading-5 font-bold tracking-[0.1em] text-[#0000B8] uppercase">
                  A project takes shape
                </p>
                <h2 className="mt-1 text-xl leading-tight font-semibold tracking-[-0.025em] sm:text-2xl">
                  One idea. Six clear stages.
                </h2>
              </div>
              <span className="inline-flex shrink-0 rounded-full border border-[#0000B8]/20 px-3 py-1.5 text-[0.65rem] leading-4 font-semibold text-[#0000B8] sm:text-xs">
                Sample outline
              </span>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-6 px-5 py-5 sm:px-7 sm:py-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
              <div className="min-w-0 md:py-1">
                <p className="text-[0.65rem] leading-5 font-bold tracking-[0.1em] text-[#FF5E0E] uppercase">
                  Idea 01
                </p>
                <h3 className="mt-2 max-w-[13ch] text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
                  Keeping local seed knowledge alive
                </h3>
                <p className="mt-3 max-w-[34ch] text-sm leading-6 text-[#353839]">
                  A sample starting point inspired by knowledge shared across
                  generations.
                </p>
                <div aria-hidden="true" className="mt-5 flex gap-1.5">
                  <span className="h-1 w-6 rounded-full bg-[#FF5E0E]" />
                  <span className="h-1 w-6 rounded-full bg-[#00FF40]" />
                  <span className="h-1 w-6 rounded-full bg-[#40E0D0]" />
                </div>
              </div>

              <ol className="m-0 grid list-none p-0">
                {stages.map((stage, index) => (
                  <li
                    className="grid min-h-11 grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-2 border-b border-[#353839]/15 text-sm leading-5 text-[#353839] first:border-t sm:text-[0.94rem]"
                    key={stage}
                  >
                    <span className="text-[0.68rem] font-bold tracking-[0.04em] text-[#0000B8]">
                      0{index + 1}
                    </span>
                    <span>{stage}</span>
                  </li>
                ))}
              </ol>
            </CardContent>

            <CardFooter className="border-t border-[#353839]/15 px-5 py-3 text-xs leading-5 text-[#353839] sm:px-7">
              Illustrative sample · Your project begins with your own idea.
            </CardFooter>
          </Card>
        </section>

        <footer className="mt-auto flex min-h-16 items-center justify-between gap-4 pt-8 text-[0.68rem] text-white/75 sm:text-xs">
          <span className="font-semibold text-white">Excelsior</span>
          <span>Local knowledge, ready to grow.</span>
        </footer>
      </div>
    </main>
  );
}
