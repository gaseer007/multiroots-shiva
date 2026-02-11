"use client";

import { CheckCircle2, Shield, TrendingUp, Timer } from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Section, Reveal, RevealItem } from "@/app/components/ui/Section";
import { Card } from "@/app/components/ui/Card";

const benefits = [
  {
    icon: CheckCircle2,
    title: "High-quality verified enquiries",
    desc: "We prioritize intent and validation so your team spends time closing, not chasing."
  },
  {
    icon: Shield,
    title: "Transparent and ethical model",
    desc: "Clear scope, honest reporting, and a working model built on trust."
  },
  {
    icon: TrendingUp,
    title: "ROI-focused service delivery",
    desc: "From messaging to funnels, we optimize for measurable outcomes and conversions."
  },
  {
    icon: Timer,
    title: "Timely execution & support",
    desc: "Fast turnaround with dependable support—so momentum never stalls."
  }
];

const steps = [
  { title: "Audit", desc: "Understand goals, audience, and current pipeline." },
  { title: "Plan", desc: "Map channels, messaging, offer, and lead qualification." },
  { title: "Launch", desc: "Deploy campaigns and iteratively improve performance." },
  { title: "Scale", desc: "Double down on what works; maintain quality and ROI." }
];

export function WhyChooseUs() {
  return (
    <Section id="why-us">
      <Container>
        <Reveal>
          <RevealItem>
            <p className="text-sm font-bold tracking-wide text-brand-green-700">
              Why Choose MultiRoots
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              A growth partner you can rely on.
            </h2>
            <p className="mt-4 max-w-2xl text-base/7 text-gray-600">
              We combine strategic clarity with dependable execution—designed to
              deliver verified enquiries and sustainable ROI.
            </p>
          </RevealItem>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <RevealItem key={b.title}>
                  <Card>
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-brand-teal/10 p-3 ring-1 ring-black/5">
                        <Icon className="h-6 w-6 text-brand-teal" />
                      </div>
                      <div>
                        <div className="text-base font-extrabold text-gray-900">
                          {b.title}
                        </div>
                        <p className="mt-2 text-sm/6 text-gray-600">{b.desc}</p>
                      </div>
                    </div>
                  </Card>
                </RevealItem>
              );
            })}
          </div>

          <RevealItem>
            <div className="mt-12 overflow-hidden rounded-3xl bg-white/70 ring-1 ring-black/5 backdrop-blur">
              <div className="grid gap-0 lg:grid-cols-5">
                <div className="p-7 lg:col-span-2">
                  <p className="text-sm font-bold tracking-wide text-brand-orange-600">
                    Process flow
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900">
                    A simple, repeatable system.
                  </h3>
                  <p className="mt-3 text-sm/6 text-gray-600">
                    A clear pathway that keeps quality high—so each step strengthens
                    the next.
                  </p>
                </div>
                <div className="relative lg:col-span-3">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_240px_at_30%_10%,rgba(34,139,34,0.12),transparent_60%),radial-gradient(600px_240px_at_90%_40%,rgba(255,165,0,0.12),transparent_60%)]" />
                  <ol className="relative grid gap-3 p-7 sm:grid-cols-2">
                    {steps.map((s, idx) => (
                      <li
                        key={s.title}
                        className="rounded-2xl bg-white/75 p-5 ring-1 ring-black/5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-extrabold text-gray-900">
                            {s.title}
                          </div>
                          <div className="rounded-full bg-brand-green-700/10 px-3 py-1 text-xs font-bold text-brand-green-700">
                            {idx + 1}
                          </div>
                        </div>
                        <p className="mt-2 text-xs/5 text-gray-600">{s.desc}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </RevealItem>
        </Reveal>
      </Container>
    </Section>
  );
}

