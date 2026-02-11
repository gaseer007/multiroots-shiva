"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import {
    Phone,
    Mail,
    MessageCircle,
    MapPin,
    Send,
    Instagram,
    Linkedin,
    Facebook
} from "lucide-react";
import { Container } from "@/app/components/ui/Container";
import { Section, Reveal, RevealItem } from "@/app/components/ui/Section";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";

const schema = z.object({
    name: z.string().min(2, "Please enter your name."),
    email: z.string().email("Please enter a valid email."),
    phone: z
        .string()
        .min(10, "Please enter a valid phone number.")
        .max(15, "Please enter a valid phone number."),
    message: z.string().min(10, "Tell us a bit more (min 10 characters).")
});

type FormValues = z.infer<typeof schema>;

export function Contact() {
    const [loading, setLoading] = React.useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { name: "", email: "", phone: "", message: "" }
    });

    async function onSubmit(values: FormValues) {
        setLoading(true);
        try {
            const result = await emailjs.send(
                "service_bkmp3zk",       // e.g., service_xxx
                "template_693xw67",      // e.g., template_yyy
                {
                    from_name: values.name,
                    from_email: values.email,
                    from_phone: values.phone,
                    message: values.message,
                },
                "sy_bnOfiO5IdPI2_I"        // EmailJS public key
            );

            toast.success("Thanks! We’ll reach out shortly.", {
                description: `Received: ${values.name} • ${values.phone}`
            });
            reset();
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }


    const fieldBase =
        "focus-ring w-full rounded-2xl bg-white/80 px-4 py-3 text-sm text-gray-900 ring-1 ring-black/10 placeholder:text-gray-400";

    return (
        <Section id="contact">
            <Container>
                <Reveal>
                    <RevealItem>
                        <p className="text-sm font-bold tracking-wide text-brand-green-700">
                            Contact
                        </p>
                        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Let’s grow your pipeline.
                        </h2>
                        <p className="mt-4 max-w-2xl text-base/7 text-gray-600">
                            Share your goals and we’ll respond with a clear plan—strategy, timelines,
                            and next steps.
                        </p>
                    </RevealItem>

                    <div className="mt-10 grid gap-6 lg:grid-cols-5">
                        <RevealItem className="lg:col-span-3">
                            <Card className="p-7">
                                <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="text-xs font-bold text-gray-700" htmlFor="name">
                                                Name
                                            </label>
                                            <input
                                                id="name"
                                                aria-invalid={!!errors.name}
                                                className={fieldBase}
                                                placeholder="Your name"
                                                {...register("name")}
                                            />
                                            {errors.name && (
                                                <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-gray-700" htmlFor="phone">
                                                Phone
                                            </label>
                                            <input
                                                id="phone"
                                                aria-invalid={!!errors.phone}
                                                className={fieldBase}
                                                placeholder="Your phone"
                                                {...register("phone")}
                                            />
                                            {errors.phone && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {errors.phone.message}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-gray-700" htmlFor="email">
                                            Email
                                        </label>
                                        <input
                                            id="email"
                                            aria-invalid={!!errors.email}
                                            className={fieldBase}
                                            placeholder="you@company.com"
                                            {...register("email")}
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-gray-700" htmlFor="message">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            aria-invalid={!!errors.message}
                                            className={fieldBase + " min-h-[120px] resize-none"}
                                            placeholder="Tell us about your business and what you want to achieve..."
                                            {...register("message")}
                                        />
                                        {errors.message && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors.message.message}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-xs text-gray-500">
                                            By submitting, you agree to be contacted by MultiRoots.
                                        </p>
                                        <Button type="submit" disabled={loading} aria-busy={loading}>
                                            {loading ? "Sending..." : "Send message"}
                                            <Send className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        </RevealItem>

                        <RevealItem className="lg:col-span-2">
                            <div className="grid gap-5">
                                <Card>
                                    <div className="grid gap-3">
                                        <div className="flex items-start gap-3">
                                            <div className="rounded-xl bg-brand-orange-500/10 p-2">
                                                <Phone className="h-5 w-5 text-brand-orange-600" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-extrabold text-gray-900">Phone</div>
                                                <a
                                                    className="mt-1 inline-block text-sm text-gray-700 hover:underline"
                                                    href="tel:+919606632334"
                                                >
                                                    96066 32334
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="rounded-xl bg-brand-green-700/10 p-2">
                                                <Mail className="h-5 w-5 text-brand-green-700" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-extrabold text-gray-900">Email</div>
                                                <a
                                                    className="mt-1 inline-block text-sm text-gray-700 hover:underline"
                                                    href="mailto:multiroots2025@gmail.com"
                                                >
                                                    multiroots2025@gmail.com
                                                </a>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="rounded-xl bg-brand-teal/10 p-2">
                                                <MessageCircle className="h-5 w-5 text-brand-teal" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-extrabold text-gray-900">WhatsApp</div>
                                                <a
                                                    className="mt-1 inline-block text-sm text-gray-700 hover:underline"
                                                    href="https://wa.me/919606632334"
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    9606632334
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                <Card>
                                    <div className="flex items-start gap-3">
                                        <div className="rounded-xl bg-brand-coral/10 p-2">
                                            <MapPin className="h-5 w-5 text-brand-coral" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-extrabold text-gray-900">Location</div>
                                            <p className="mt-1 text-sm/6 text-gray-700">
                                                Novel Tech Park, Hosur Rd, Kudlu Gate, Krishna Reddy Industrial
                                                Area, Bengaluru, Karnataka 560068
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-black/10">
                                        <iframe
                                            title="MultiRoots location map"
                                            src="https://www.google.com/maps?q=Novel%20Tech%20Park%20Hosur%20Rd%20Kudlu%20Gate%20Bengaluru&output=embed"
                                            className="h-56 w-full"
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                        />
                                    </div>
                                </Card>

                                <Card>
                                    <div className="text-sm font-extrabold text-gray-900">Social</div>
                                    <div className="mt-3 flex items-center gap-3">
                                        {[
                                            { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/multi.roots" },
                                            { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/multi-roots-8277393aa" },
                                            { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com/share/1KoNAtJugF/" }
                                        ].map(({ Icon, label, href }) => (
                                            <a
                                                key={label}
                                                href={href}
                                                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 ring-1 ring-black/10 hover:bg-white"
                                                aria-label={label}
                                            >
                                                <Icon className="h-5 w-5" />
                                            </a>
                                        ))}
                                    </div>

                                </Card>
                            </div>
                        </RevealItem>
                    </div>
                </Reveal>
            </Container>
        </Section>
    );
}

