"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderKanban, Home, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type WorkspaceSidebarProps = Readonly<{
  children: ReactNode;
}>;

type SidebarContentProps = Readonly<{
  headingId: string;
  onNavigate?: () => void;
  onClose?: () => void;
}>;

function SidebarContent({
  headingId,
  onNavigate,
  onClose,
}: SidebarContentProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <Link
          aria-label="Excelsior workspace home"
          className="inline-flex w-fit items-center gap-3 text-white outline-none focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0000B8]"
          href="/app"
          onClick={onNavigate}
        >
          <Image
            alt=""
            className="size-10"
            height={48}
            priority
            src="/excelsior-rocket.svg"
            width={48}
          />
          <span className="text-lg font-black tracking-[-0.03em]">
            Excelsior
          </span>
        </Link>

        {onClose ? (
          <button
            aria-label="Close workspace menu"
            autoFocus
            className="inline-flex size-10 shrink-0 items-center justify-center border-2 border-[#000000] bg-[#FF5E0E] text-[#000000] shadow-[3px_3px_0_#000000] outline-none focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0000B8]"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        ) : null}
      </div>

      <nav
        aria-label="Workspace navigation"
        className="mt-7 flex flex-1 flex-col gap-7 lg:mt-10"
      >
        <Link
          className="inline-flex h-11 items-center gap-3 border-2 border-[#000000] bg-[#FF5E0E] px-3 font-bold text-[#000000] shadow-[4px_4px_0_#000000] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0000B8]"
          href="/app"
          onClick={onNavigate}
        >
          <Home aria-hidden="true" className="size-4" />
          Home
        </Link>

        <section aria-labelledby={headingId}>
          <h2
            className="mb-3 text-xs font-black uppercase tracking-[0.12em] text-[#40E0D0]"
            id={headingId}
          >
            Projects
          </h2>

          <ul className="m-0 list-none p-0">
            <li>
              <Link
                className="flex flex-col gap-1 border-2 border-[#000000] bg-[#F5F5F5] px-3 py-3 text-[#000000] shadow-[4px_4px_0_#000000] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0000B8]"
                href="/app/#recent-projects"
                onClick={onNavigate}
              >
                <span className="flex items-start gap-2 text-sm font-bold leading-5">
                  <FolderKanban
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  Keeping local seed knowledge alive
                </span>
                <span className="ml-6 w-fit border border-[#000000] bg-[#00FF40] px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em]">
                  Example
                </span>
              </Link>
            </li>
          </ul>

          <Link
            className="mt-4 inline-flex h-10 w-full items-center justify-between gap-2 border-2 border-[#000000] bg-[#40E0D0] px-3 text-sm font-bold text-[#000000] shadow-[4px_4px_0_#000000] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#00FF40] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0000B8]"
            href="/app/#recent-projects"
            onClick={onNavigate}
          >
            Manage projects
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </section>
      </nav>

      <div className="mt-7 flex items-center gap-3 border-t-2 border-white pt-4 lg:mt-auto lg:pt-5">
        <Avatar
          aria-label="Student profile placeholder"
          className="size-11"
          role="img"
        >
          <AvatarFallback>ST</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white">Student</p>
          <p className="text-xs text-white">Workspace profile</p>
        </div>
      </div>
    </>
  );
}

export function WorkspaceSidebar({ children }: WorkspaceSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <div className="flex min-h-svh flex-col bg-[#F5F5F5] lg:flex-row">
      <aside
        aria-label="Excelsior workspace sidebar"
        className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r-4 border-[#000000] bg-[#0000B8] px-5 py-6 text-white shadow-[5px_0_0_#000000] lg:flex"
      >
        <SidebarContent headingId="desktop-projects-heading" />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-4 border-b-2 border-[#000000] bg-[#F5F5F5] px-5 lg:hidden">
          <button
            aria-controls="mobile-workspace-sidebar"
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            aria-label="Open workspace menu"
            className="inline-flex size-11 shrink-0 items-center justify-center border-2 border-[#000000] bg-[#FF5E0E] text-[#000000] shadow-[3px_3px_0_#000000] outline-none focus-visible:ring-2 focus-visible:ring-[#0000B8] focus-visible:ring-offset-2"
            onClick={() => setIsOpen(true)}
            ref={triggerRef}
            type="button"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
          <Link
            aria-label="Excelsior workspace home"
            className="inline-flex items-center gap-2 text-[#000000]"
            href="/app"
          >
            <Image
              alt=""
              className="size-8"
              height={40}
              priority
              src="/excelsior-rocket.svg"
              width={40}
            />
            <span className="font-black tracking-[-0.02em]">Excelsior</span>
          </Link>
        </header>

        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>

      <dialog
        aria-label="Excelsior workspace menu"
        className="fixed inset-0 m-0 h-svh max-h-none w-screen max-w-none border-0 bg-transparent p-0 backdrop:bg-[#000000]/60 lg:hidden"
        id="mobile-workspace-sidebar"
        onCancel={() => setIsOpen(false)}
        onClose={() => {
          setIsOpen(false);
          triggerRef.current?.focus();
        }}
        ref={dialogRef}
      >
        <div className="flex h-full w-full">
          <aside className="flex h-full w-72 max-w-[85vw] shrink-0 flex-col border-r-4 border-[#000000] bg-[#0000B8] px-5 py-6 text-white shadow-[5px_0_0_#000000]">
            <SidebarContent
              headingId="mobile-projects-heading"
              onClose={() => setIsOpen(false)}
              onNavigate={() => setIsOpen(false)}
            />
          </aside>
          <button
            aria-label="Close workspace menu"
            className="h-full min-w-0 flex-1 cursor-default border-0 bg-transparent p-0"
            onClick={() => setIsOpen(false)}
            tabIndex={-1}
            type="button"
          />
        </div>
      </dialog>
    </div>
  );
}
