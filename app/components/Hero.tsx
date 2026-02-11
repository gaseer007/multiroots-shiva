"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, TrendingUp, FileText, Building2, Sparkles } from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Button } from "@/app/components/ui/Button";

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -80]);
  const y3 = useTransform(scrollY, [0, 600], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const services = [
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Performance campaigns, content, SEO"
    },
    {
      icon: CheckCircle2,
      title: "Lead Generation",
      description: "High-quality verified enquiries"
    },
    {
      icon: FileText,
      title: "Tax Planning",
      description: "Practical planning & compliance"
    },
    {
      icon: Building2,
      title: "Banking Loans",
      description: "Loan guidance & documentation"
    }
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Strong Hero Background */}
      <div className="absolute inset-0 -z-20">

        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-orange-50" />

        {/* Large color blobs */}
        <motion.div
          style={{ y: y1 }}
          className="absolute -top-40 -right-40 h-[900px] w-[900px] rounded-full blur-[140px] bg-green-400/50"
        />

        <motion.div
          style={{ y: y2 }}
          className="absolute -bottom-40 -left-40 h-[900px] w-[900px] rounded-full blur-[140px] bg-orange-400/45"
        />

        <motion.div
          style={{ y: y3 }}
          className="absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] bg-emerald-400/40"
        />

        {/* Slight vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/40" />

      </div>

      <Container className="relative min-h-[90dvh] py-4 px-2 sm:min-h-[95dvh] sm:py-6 sm:px-4 lg:py-8 lg:px-6 xl:py-10">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          {/* Left content */}
          <div className="lg:col-span-7">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-green-300 px-3 py-1.5 text-xs font-medium text-green-800 shadow-sm backdrop-blur-sm sm:gap-2 sm:px-4 sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 text-orange-500 sm:h-4 sm:w-4 flex-shrink-0" />
                <span className="leading-tight">Everything you need to grow—under one canopy</span>
              </div>
            </motion.div>

            {/* Main heading - Fluid typography */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[clamp(2rem,5vw+1rem,4rem)] font-bold leading-[1.1] tracking-tight text-slate-900 sm:mt-8"
              style={{ fontFamily: "'Cal Sans', 'Inter', sans-serif" }}
            >
              Trusted Partner for
              <span className="mt-1 block bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 bg-clip-text text-transparent sm:mt-2">
                Business Growth
              </span>
            </motion.h1>

            {/* Subheading - Fluid typography */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 max-w-2xl text-[clamp(1rem,2vw+0.5rem,1.25rem)] leading-relaxed text-slate-600 sm:mt-6"
            >
              From lead acquisition to advisory support, MultiRoots brings together growth strategy
              and execution—built for <span className="font-semibold text-slate-900">measurable ROI</span>.
            </motion.p>

            {/* CTA buttons - Responsive layout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4"
            >
              <a href="#contact" className="w-full sm:w-auto">
                <Button className="group relative w-full overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-all hover:shadow-xl hover:shadow-green-600/35 sm:px-8 sm:py-5 sm:text-base">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
                  </span>
                  <div className="absolute inset-0  opacity-0 transition-opacity group-hover:opacity-100" />
                </Button>
              </a>
              <a href="#services" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  className="w-full border-2 border-orange-300 bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-4 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-orange-400 hover:from-orange-100 hover:to-amber-100 hover:shadow-md sm:px-8 sm:py-5 sm:text-base"
                >
                  Explore Services
                </Button>
              </a>
            </motion.div>

            {/* Trust indicators - Responsive spacing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-6 lg:gap-8"
            >
              <div className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
                <div className="h-2 w-2 flex-shrink-0 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
                <span className="font-medium">Based in Bengaluru</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
                <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-green-600 sm:h-4 sm:w-4" />
                <span>Verified Enquiries</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
                <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-orange-500 sm:h-4 sm:w-4" />
                <span>ROI-Focused Delivery</span>
              </div>
            </motion.div>
          </div>

          {/* Right content - Services showcase */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              {/* Main card - Responsive padding */}
              <div className="relative rounded-2xl border border-green-200/60 bg-white/90 p-5 shadow-2xl shadow-green-900/10 backdrop-blur-xl sm:rounded-3xl sm:p-6 lg:p-8">
                {/* Header with logo - Responsive sizing */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 sm:pb-5 lg:pb-6">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-green-500 via-emerald-500 to-orange-500 p-[2px] shadow-lg sm:h-12 sm:w-12 sm:rounded-xl">
                      <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-white sm:rounded-[10px]">
                        <Image
                          src="/multiroots.jpeg"
                          alt="MultiRoots"
                          width={40}
                          height={40}
                          className="h-8 w-auto object-contain sm:h-10"
                          priority
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 sm:text-lg">MultiRoots</h3>
                      <p className="text-[10px] text-slate-500 sm:text-xs">Growth Platform</p>
                    </div>
                  </div>
                  <div className="rounded-full bg-gradient-to-r from-green-50 to-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-green-700 ring-1 ring-green-200 sm:px-3 sm:text-xs">
                    Active
                  </div>
                </div>

                {/* Services grid - Responsive spacing */}
                <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    const isEven = index % 2 === 0;
                    return (
                      <a key={service.title} href="#services" className="block">
                        <motion.div
                          key={service.title}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                          className="group relative overflow-hidden rounded-lg border border-slate-200/80 bg-gradient-to-br from-slate-50/50 to-white p-3 transition-all hover:border-green-300 hover:shadow-lg hover:shadow-green-500/10 sm:rounded-xl sm:p-4"
                        >
                          <div className="flex items-start gap-3 sm:gap-4">
                            <div
                              className={`flex-shrink-0 rounded-md p-2 shadow-sm transition-transform group-hover:scale-110 sm:rounded-lg sm:p-2.5 ${isEven
                                ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                                : 'bg-gradient-to-br from-orange-500 to-amber-600'
                                }`}
                            >
                              <Icon className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className={`text-sm font-semibold transition-colors sm:text-base ${isEven
                                ? 'text-slate-900 group-hover:text-green-700'
                                : 'text-slate-900 group-hover:text-orange-600'
                                }`}>
                                {service.title}
                              </h4>
                              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                                {service.description}
                              </p>
                            </div>
                            <ArrowRight className={`h-3.5 w-3.5 flex-shrink-0 text-slate-400 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 sm:h-4 sm:w-4 ${isEven ? 'group-hover:text-green-600' : 'group-hover:text-orange-500'
                              }`} />
                          </div>
                        </motion.div>
                      </a>
                    );
                  })}
                </div>

                {/* Stats footer - Responsive sizing */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="mt-4 grid grid-cols-3 gap-3 rounded-lg bg-gradient-to-r from-green-50/50 via-emerald-50/50 to-orange-50/50 p-3 sm:mt-5 sm:gap-4 sm:rounded-xl sm:p-4"
                >
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-lg font-bold text-transparent sm:text-xl lg:text-2xl">ROI</div>
                    <div className="text-[10px] text-slate-600 sm:text-xs">Focused</div>
                  </div>
                  <div className="border-x border-slate-200 text-center">
                    <div className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-lg font-bold text-transparent sm:text-xl lg:text-2xl">Fast</div>
                    <div className="text-[10px] text-slate-600 sm:text-xs">Execution</div>
                  </div>
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-lg font-bold text-transparent sm:text-xl lg:text-2xl">24/7</div>
                    <div className="text-[10px] text-slate-600 sm:text-xs">Support</div>
                  </div>
                </motion.div>
              </div>

              {/* Decorative glow elements matching logo colors */}
              <div className="absolute -right-3 -top-3 -z-10 h-16 w-16 rounded-full bg-gradient-to-br from-orange-300/40 to-amber-400/40 blur-2xl sm:-right-4 sm:-top-4 sm:h-20 sm:w-20 lg:h-24 lg:w-24" />
              <div className="absolute -bottom-3 -left-3 -z-10 h-20 w-20 rounded-full bg-gradient-to-tr from-green-300/40 to-emerald-400/40 blur-2xl sm:-bottom-4 sm:-left-4 sm:h-24 sm:w-24 lg:h-32 lg:w-32" />
              <div className="absolute right-1/4 top-1/2 -z-10 h-16 w-16 rounded-full bg-gradient-to-br from-teal-300/30 to-cyan-400/30 blur-2xl sm:h-20 sm:w-20" />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator - Hidden on small mobile */}
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-green-600 sm:flex sm:bottom-8"
        >
          <span className="text-xs font-medium uppercase tracking-wider">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.a>
      </Container>
    </section>
  );
}
