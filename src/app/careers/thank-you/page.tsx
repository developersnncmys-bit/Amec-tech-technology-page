"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { Footer } from "@/components/Footer";

export default function CareersThankYouPage() {
  const ref = useRef<HTMLElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-ty-check]", { scale: 0.6, autoAlpha: 0, duration: 0.6 })
        .from(
          "[data-ty-line]",
          { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.12 },
          "-=0.25"
        )
        .from(
          "[data-ty-actions] > *",
          { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.08 },
          "-=0.3"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={ref}
        className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 pt-28 pb-16 md:pt-32"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 35%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 70%)",
          }}
        />

        <div className="relative mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
          <span
            data-ty-check
            className="grid h-20 w-20 place-items-center rounded-full bg-white text-black md:h-24 md:w-24"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-9 w-9 md:h-11 md:w-11"
              aria-hidden
            >
              <path d="m5 12 5 5L20 7" />
            </svg>
          </span>

          <p
            data-ty-line
            className="mt-8 font-display text-xs font-medium uppercase tracking-[0.3em] text-white/70 md:text-sm"
          >
            Application Received
          </p>

          <h1
            data-ty-line
            className="mt-4 font-display text-[32px] font-semibold leading-[1.1] text-white md:text-[52px] lg:text-[60px]"
          >
            Thank you for applying.
          </h1>

          <p
            data-ty-line
            className="mt-5 max-w-[560px] text-sm leading-relaxed text-white/75 md:text-base"
          >
            We&apos;ve received your application and our team will review it
            shortly. If your profile matches what we&apos;re looking for,
            we&apos;ll reach out to you directly.
          </p>

          <div
            data-ty-actions
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          >
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-display text-sm font-semibold text-black transition hover:bg-white/90 md:text-base"
            >
              Back to Home
            </Link>
            <Link
              href="/careers/SeniorSalesManager"
              className="inline-flex items-center justify-center rounded-md border border-white/20 px-6 py-3 font-display text-sm font-medium text-white/85 transition hover:border-white/50 hover:bg-white/[0.04] hover:text-white md:text-base"
            >
              Submit Another Application
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
