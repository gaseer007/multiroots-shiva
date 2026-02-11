"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { Container } from "@/app/components/ui/Container";
import { Button } from "@/app/components/ui/Button";

const navItems = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Why Us", href: "#why-us" },
    { label: "Approach", href: "#approach" },
    { label: "Contact", href: "#contact" }
];

function useScrolled(threshold = 12) {
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > threshold);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [threshold]);
    return scrolled;
}

export function Navbar() {
    const scrolled = useScrolled(10);
    const [open, setOpen] = React.useState(false);

    React.useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "sticky top-0 z-50 w-full transition",
                scrolled ? "bg-white/80 backdrop-blur-md ring-1 ring-black/5" : "bg-transparent"
            )}
        >
            <Container className="py-3">
                <div className="flex items-center justify-between">
                    <Link
                        href="#top"
                        className="focus-ring flex items-center gap-3 rounded-full px-2 py-1"
                        aria-label="MultiRoots Home"
                    >
                        <motion.div
                            whileHover={{ rotate: -5, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 260, damping: 18 }}
                            className="shine-effect rounded-full"
                        >
                            <Image src="/multiroots.jpeg" alt="MultiRoots logo" width={44} height={44} />
                        </motion.div>
                        <div className="leading-tight">
                            <div className="text-sm font-extrabold tracking-tight text-gray-900">
                                MultiRoots
                            </div>
                            <div className="text-xs text-gray-600">Growth & Lead Generation</div>
                        </div>
                    </Link>

                    <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="focus-ring rounded-full px-3 py-2 text-sm font-semibold text-gray-700 hover:text-gray-900"
                            >
                                {item.label}
                            </a>
                        ))}
                        {/* <button
                            type="button"
                            onClick={toggle}
                            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10 bg-white/70 hover:bg-white"
                            aria-label="Toggle dark mode"
                        >
                            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </button> */}
                        <a href="#contact">
                            <Button>Get Started</Button>
                        </a>
                    </nav>

                    <div className="flex items-center gap-2 md:hidden">
                        <button
                            type="button"
                            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10 bg-white/70 hover:bg-white"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </Container>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm md:hidden"
                        onClick={() => setOpen(false)}
                        aria-hidden="true"
                    >
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", stiffness: 260, damping: 28 }}
                            className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-white p-5 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                            aria-label="Mobile menu"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Image
                                        src="/multiroots.jpeg"
                                        alt="MultiRoots logo"
                                        width={40}
                                        height={40}
                                    />
                                    <div className="text-sm font-extrabold">MultiRoots</div>
                                </div>
                                <button
                                    type="button"
                                    className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10"
                                    onClick={() => setOpen(false)}
                                    aria-label="Close menu"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="mt-6 grid gap-1">
                                {navItems.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="focus-ring rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-black/5"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>

                            <div className="mt-6">
                                <a href="#contact" onClick={() => setOpen(false)}>
                                    <Button className="w-full">Get Started</Button>
                                </a>
                                <p className="mt-4 text-xs text-gray-500">
                                    © {new Date().getFullYear()} MultiRoots. All rights reserved.
                                </p>
                            </div>
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}

