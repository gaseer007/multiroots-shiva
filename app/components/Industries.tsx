"use client";

import {
  Building2,
  BadgeCheck,
  Home,
  Plane,
  LaptopMinimal
} from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Section, Reveal, RevealItem } from "@/app/components/ui/Section";
import { Card } from "@/app/components/ui/Card";

const industries = [
  { icon: Building2, title: "Banking & Financial Services" },
  { icon: BadgeCheck, title: "Company Registration & Compliance" },
  { icon: Home, title: "Real Estate & Property Services" },
  { icon: Plane, title: "Travel & Tour Services" },
  { icon: LaptopMinimal, title: "Digital & Professional Services" }
];

export function Industries() {
  return (
    <Section id="industries" className="relative">
      <Container>
        <Reveal>
          <RevealItem>
            <p className="text-sm font-bold tracking-wide text-brand-orange-600">
              Industry Solutions
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Proven playbooks across high-intent industries.
            </h2>
            <p className="mt-4 max-w-2xl text-base/7 text-gray-600">
              We adapt channel strategy, messaging, and qualification to the needs of
              each sector—so your pipeline stays healthy.
            </p>
          </RevealItem>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <RevealItem key={ind.title} className="h-full">
                  <Card className="h-full">
                    <div className="flex items-center gap-4">
                      <div className="rounded-2xl bg-brand-green-700/10 p-3 ring-1 ring-black/5">
                        <Icon className="h-6 w-6 text-brand-green-700" />
                      </div>
                      <div className="text-sm font-extrabold text-gray-900">
                        {ind.title}
                      </div>
                    </div>
                    <p className="mt-3 text-sm/6 text-gray-600">
                      Targeted acquisition + qualification tailored to your industry.
                    </p>
                  </Card>
                </RevealItem>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

