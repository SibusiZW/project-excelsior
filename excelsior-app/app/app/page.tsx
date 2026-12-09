import { ProjectIdeaInput } from "@/components/project-idea-input";

export default function MainPage() {
  return (
    <main
      className="flex flex-1 flex-col bg-[#F5F5F5] px-5 py-6 text-[#000000] sm:px-8 sm:py-8 lg:min-h-svh lg:px-12"
      id="home"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col">
        <section
          aria-labelledby="workspace-title"
          className="mx-auto flex w-full max-w-3xl flex-col items-center pt-14 text-center sm:pt-20"
        >
          <h1
            className="max-w-[18ch] text-[clamp(2rem,5vw,3.25rem)] leading-[1.02] font-black tracking-[-0.04em] text-balance"
            id="workspace-title"
          >
            What would you like to work on?
          </h1>
          <ProjectIdeaInput />
        </section>

        <section
          aria-labelledby="recent-projects-heading"
          className="mt-auto w-full pt-14 sm:pt-20"
        >
        </section>
      </div>
    </main>
  );
}
