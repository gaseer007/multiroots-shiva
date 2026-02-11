import type { Metadata } from "next";
import "./styles/globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  // Update this to your production domain when deploying
  metadataBase: new URL("https://multiroots.in"),
  title: {
    default: "MultiRoots | Business Growth & Lead Generation",
    template: "%s | MultiRoots"
  },
  description:
    "MultiRoots is your trusted business growth and lead generation partner—ROI-focused marketing, verified enquiries, and dependable execution.",
  openGraph: {
    title: "MultiRoots | Business Growth & Lead Generation",
    description:
      "Trusted Business Growth & Lead Generation Partner. Verified enquiries, transparent working model, ROI-focused delivery, timely execution.",
    type: "website"
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white font-sans antialiased">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

