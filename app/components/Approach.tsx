"use client";

import { Brain, Route, Rocket, Headset } from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Section, Reveal, RevealItem } from "@/app/components/ui/Section";
import { Card } from "@/app/components/ui/Card";

const approach = [
  {
    icon: Brain,
    title: "Understanding",
    desc: "We align on goals, audiences, and the exact outcomes you want to drive."
  },
  {
    icon: Route,
    title: "Strategy",
    desc: "We design a clear acquisition plan—channels, messaging, offers, and qualification."
  },
  {
    icon: Rocket,
    title: "Delivery",
    desc: "Campaign execution with iteration—optimizing for quality leads and ROI."
  },
  {
    icon: Headset,
    title: "Support",
    desc: "Timely updates, reporting, and continuous improvements as you scale."
  }
];

export function Approach() {
  return (
    <Section id="approach">
      <Container>
        <Reveal>
          <RevealItem>
            <p className="text-sm font-bold tracking-wide text-brand-orange-600">
              Our Approach
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Strategy to support—end-to-end.
            </h2>
            <p className="mt-4 max-w-2xl text-base/7 text-gray-600">
              A simple pathway built for clarity and momentum—so every step strengthens
              your growth roots.
            </p>
          </RevealItem>

          <div className="relative mt-10">
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              <svg
                viewBox="0 0 1200 180"
                className="h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M60 90 C210 30, 320 150, 480 90 C640 30, 760 150, 920 90 C1040 55, 1120 70, 1140 90"
                  stroke="rgba(34,139,34,0.25)"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M60 90 C210 30, 320 150, 480 90 C640 30, 760 150, 920 90 C1040 55, 1120 70, 1140 90"
                  stroke="rgba(255,165,0,0.20)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="grid gap-5 lg:grid-cols-4">
              {approach.map((a) => {
                const Icon = a.icon;
                return (
                  <RevealItem key={a.title} className="h-full">
                    <Card className="h-full">
                      <div className="flex items-center gap-4">
                        <div className="rounded-2xl bg-brand-coral/10 p-3 ring-1 ring-black/5">
                          <Icon className="h-6 w-6 text-brand-coral" />
                        </div>
                        <div className="text-base font-extrabold text-gray-900">
                          {a.title}
                        </div>
                      </div>
                      <p className="mt-3 text-sm/6 text-gray-600">{a.desc}</p>
                    </Card>
                  </RevealItem>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

