"use client";

import * as React from "react";
import { Megaphone, Users, Landmark, BadgePercent } from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Section, Reveal, RevealItem } from "@/app/components/ui/Section";
import { TiltCard } from "@/app/components/ui/TiltCard";

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Performance campaigns, content, SEO, and conversion optimization tailored to your niche.",
    details: [
      "End-to-end campaigns across search, social, and display with clear performance targets.",
      "Conversion-focused landing pages and content so you get more from every click.",
      "Transparent reporting on cost per lead, channel performance, and ROI."
    ]
  },
  {
    icon: Users,
    title: "Lead Generation",
    desc: "High-quality verified enquiries using targeted funnels and multi-channel outreach.",
    details: [
      "Targeted funnels that prioritise high-intent prospects for your specific services.",
      "Multi-channel outreach via ads, email, and WhatsApp to keep your pipeline active.",
      "Simple follow-up structures so your sales team never loses track of hot leads."
    ]
  },
  {
    icon: BadgePercent,
    title: "Tax Planning",
    desc: "Practical planning and compliance support designed to protect cashflow and reduce risk.",
    details: [
      "Structured tax planning in partnership with qualified professionals.",
      "Cashflow-aware recommendations so obligations don’t disrupt operations.",
      "Reminders and support for key filings to reduce compliance risk."
    ]
  },
  {
    icon: Landmark,
    title: "Banking Loans",
    desc: "Guidance across loan options and documentation support to speed up approvals.",
    details: [
      "Guidance on selecting the right working capital, term, or project finance options.",
      "Documentation checklists that reduce back-and-forth with lenders.",
      "Support from enquiry to disbursal with a clear view of next steps."
    ]
  }
];

export function Services() {
  const [openTitle, setOpenTitle] = React.useState<string | null>(null);

  return (
    <Section id="services">
      <Container>
        <Reveal>
          <RevealItem>
            <p className="text-sm font-bold tracking-wide text-brand-green-700">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to grow—under one canopy.
            </h2>
            <p className="mt-4 max-w-2xl text-base/7 text-gray-600">
              From lead acquisition to advisory support, MultiRoots brings together
              growth strategy and execution—built for measurable ROI.
            </p>
          </RevealItem>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((s) => {
              const Icon = s.icon;
              const isOpen = openTitle === s.title;

              return (
                <RevealItem key={s.title}>
                  <TiltCard className="h-full p-7 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-brand-orange-500/10 p-3 ring-1 ring-black/5">
                        <Icon className="h-6 w-6 text-brand-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-extrabold text-gray-900">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-sm/6 text-gray-600">{s.desc}</p>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenTitle((prev) => (prev === s.title ? null : s.title))
                          }
                          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-700 focus-ring"
                        >
                          <span>{isOpen ? "Hide details" : "Learn more"}</span>
                          <span
                            aria-hidden="true"
                            className={`transform transition-transform duration-200 ${isOpen ? "translate-x-0.5 rotate-90" : "translate-x-0"
                              }`}
                          >
                            →
                          </span>
                        </button>

                        {isOpen && (
                          <div className="mt-4 space-y-2 border-t border-dashed border-brand-orange-200 pt-4 text-sm/6 text-gray-700">
                            {s.details.map((detail: string) => (
                              <p key={detail}>{detail}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </RevealItem>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}


