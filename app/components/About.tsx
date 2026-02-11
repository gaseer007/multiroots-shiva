"use client";

import { Leaf, ShieldCheck, Target, Handshake } from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Section, Reveal, RevealItem } from "@/app/components/ui/Section";
import { Counter } from "@/app/components/ui/Counter";

const values = [
  {
    icon: Handshake,
    title: "Ethical & Transparent",
    desc: "Clear deliverables, honest reporting, and long-term partnerships."
  },
  {
    icon: Target,
    title: "ROI-Focused",
    desc: "We optimize for outcomes—quality leads, conversions, and growth."
  },
  {
    icon: ShieldCheck,
    title: "Dependable Execution",
    desc: "Timely delivery, dependable support, and consistent follow-through."
  },
  {
    icon: Leaf,
    title: "Organic Growth Mindset",
    desc: "Sustainable systems that compound—like roots that strengthen over time."
  }
];

export function About() {
  return (
    <Section id="about" className="relative">
      <Container>
        <Reveal className="grid items-start gap-10 lg:grid-cols-2">
          <RevealItem>
            <p className="text-sm font-bold tracking-wide text-brand-green-700">
              About MultiRoots
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Built to help your business grow—root to revenue.
            </h2>
            <p className="mt-4 max-w-xl text-base/7 text-gray-600">
              MultiRoots is a business growth and lead generation partner helping
              companies build predictable pipelines. We blend digital marketing,
              verified enquiries, and practical advisory services—so you can scale
              confidently.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/80 p-5 ring-1 ring-black/5">
                <div className="text-xs font-semibold text-gray-500">
                  Lead Quality Focus
                </div>
                <div className="mt-2 text-3xl font-extrabold text-gray-900">
                  <Counter to={95} suffix="%" />
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  Verification-first approach
                </div>
              </div>
              <div className="rounded-2xl bg-white/80 p-5 ring-1 ring-black/5">
                <div className="text-xs font-semibold text-gray-500">
                  Faster Turnaround
                </div>
                <div className="mt-2 text-3xl font-extrabold text-gray-900">
                  <Counter to={3} suffix="x" />
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  Streamlined delivery model
                </div>
              </div>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="relative overflow-hidden rounded-3xl bg-white/70 p-8 ring-1 ring-black/5 backdrop-blur">
              <div className="pointer-events-none absolute inset-0 opacity-90 [mask-image:radial-gradient(60%_55%_at_50%_35%,black,transparent)]">
                <svg
                  className="h-full w-full"
                  viewBox="0 0 800 500"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M400 50 C360 130 280 150 250 220 C220 290 280 330 300 360"
                    stroke="rgba(34,139,34,0.35)"
                    strokeWidth="10"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M400 50 C440 130 520 150 550 220 C580 290 520 330 500 360"
                    stroke="rgba(255,140,0,0.35)"
                    strokeWidth="10"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M400 240 C340 260 290 300 250 350"
                    stroke="rgba(18,181,176,0.35)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M400 240 C460 260 510 300 550 350"
                    stroke="rgba(255,107,107,0.32)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M400 240 C400 320 360 380 320 430"
                    stroke="rgba(34,139,34,0.25)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M400 240 C400 320 440 380 480 430"
                    stroke="rgba(255,165,0,0.25)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="relative">
                <p className="text-sm font-bold tracking-wide text-brand-orange-600">
                  Vision
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900">
                  Growth that’s sustainable, measurable, and ethical.
                </h3>
                <p className="mt-3 text-sm/6 text-gray-600">
                  Like a healthy tree, strong roots create lasting growth. We build
                  systems—strategy, delivery, and support—that compound over time.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {values.map((v) => {
                    const Icon = v.icon;
                    return (
                      <div
                        key={v.title}
                        className="rounded-2xl bg-white/80 p-5 ring-1 ring-black/5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-brand-green-700/10 p-2">
                            <Icon className="h-5 w-5 text-brand-green-700" />
                          </div>
                          <div className="text-sm font-extrabold text-gray-900">
                            {v.title}
                          </div>
                        </div>
                        <p className="mt-2 text-xs/5 text-gray-600">{v.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </RevealItem>
        </Reveal>
      </Container>
    </Section>
  );
}

