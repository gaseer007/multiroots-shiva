"use client";

import { Container } from "@/app/components/ui/Container";
import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Why Us", href: "#why-us" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Digital Marketing",
  "Lead Generation",
  "Tax Planning",
  "Banking Loans",
];

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white/70 backdrop-blur">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <Link href="#top" className="inline-flex items-center gap-3">
              <Image
                src="/multiroots.jpeg"
                alt="MultiRoots logo"
                width={46}
                height={46}
              />
              <div>
                <div className="text-base font-extrabold text-gray-900">
                  MultiRoots
                </div>
                <div className="text-xs text-gray-600">
                  Business Growth &amp; Lead Generation
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm/6 text-gray-600">
              Verified enquiries, transparent execution, and ROI-focused
              delivery—built for consistent pipeline growth.
            </p>
          </div>

          <div>
            <div className="text-sm font-extrabold text-gray-900">
              Quick links
            </div>
            <ul className="mt-4 grid gap-2 text-sm text-gray-700">
              {links.map((l) => (
                <li key={l.href}>
                  <a className="hover:underline" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-extrabold text-gray-900">Services</div>
            <ul className="mt-4 grid gap-2 text-sm text-gray-700">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-extrabold text-gray-900">Contact</div>
            <div className="mt-4 grid gap-2 text-sm text-gray-700">
              <a className="hover:underline" href="tel:+919620923664">
                96209 23664
              </a>
              <a
                className="hover:underline"
                href="mailto:multiroots2025@gmail.com"
              >
                multiroots2025@gmail.com
              </a>
              <a
                className="hover:underline"
                href="https://wa.me/+919620923664"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp: +91 9620923664
              </a>

              <div className="text-xs text-gray-500">
                Novel Tech Park, Hosur Rd, Kudlu Gate, Bengaluru 560068
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/5 pt-8 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} MultiRoots. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">
              Privacy
            </a>
            <a href="#" className="hover:underline">
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
