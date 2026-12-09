import {
  ArrowUp,
  Dice5,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export function ProjectIdeaInput() {
  return (
    <section aria-label="Project idea input" className="mt-8 w-full text-left">
      <div className="rounded-xl border-[3px] border-[#000000] bg-[#FFFFFF] shadow-[6px_6px_0_#000000] transition-shadow focus-within:shadow-[7px_7px_0_#0000B8] focus-within:ring-2 focus-within:ring-[#0000B8] focus-within:ring-offset-2">
        <label className="sr-only" htmlFor="project-idea">
          Describe your project idea
        </label>
        <textarea
          aria-describedby="ai-connection-note"
          className="min-h-32 w-full resize-none border-0 bg-transparent px-4 py-4 text-base leading-6 text-[#000000] caret-[#0000B8] outline-none placeholder:text-[#353839] focus-visible:ring-0 sm:px-5 sm:py-5"
          id="project-idea"
          name="project-idea"
          placeholder="What is something you would like to improve or learn about?"
          rows={3}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-3 sm:px-4 sm:pb-4">

          <div className="flex items-center gap-3">
            <Button
              className="bg-black text-white hover:bg-white hover:text-black"
              size="icon"
            >
              <Dice5 />
            </Button>
            <Button
              className="rounded-lg border-2 border-[#000000] bg-[#00FF40] p-0 text-white shadow-[3px_3px_0_#000000] disabled:opacity-100 size-10 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0000b8]"
              size="icon"
              
              type="button"
            >
              <ArrowUp aria-hidden="true" className="size-5" />
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
}
