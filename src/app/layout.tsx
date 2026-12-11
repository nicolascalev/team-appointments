import { createTheme, mantineHtmlProps } from "@mantine/core";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/dropzone/styles.css";
import '@mantine/nprogress/styles.css';
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/user-context";
import { getCurrentUser } from "@/actions/auth";
import crypto from "crypto";
import { NavigationProgressWrapper } from "@/components/NavigationProgressWrapper";
import AppMantineProvider from "@/components/AppMantineProvider";
import { colorSchemeInitScript } from "@/lib/color-scheme";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const theme = createTheme({
  primaryColor: "indigo",
  fontFamily: inter.style.fontFamily,
  // Mantine 9 changed the default radius to "md"; keep the 8.x look.
  defaultRadius: "sm",
});

export const metadata: Metadata = {
  metadataBase: (() => {
    try {
      return new URL(process.env.NEXT_PUBLIC_URL || "https://teamlypro.com");
    } catch {
      return new URL("https://teamlypro.com");
    }
  })(),
  title: "Teamlypro | Free online booking for teams",
  description:
    "Free appointment booking for salons, barbershops, studios and clinics with a team. One booking link, real-time availability, no per-seat pricing and no commission.",
  applicationName: "Teamlypro",
  openGraph: {
    type: "website",
    siteName: "Teamlypro",
    title: "Teamlypro | Free online booking for teams",
    description:
      "One booking link for your whole team. Clients pick the service, the team member and an open time. Free forever, no commission.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Teamlypro: free online booking for teams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Teamlypro | Free online booking for teams",
    description:
      "One booking link for your whole team. Free forever, no per-seat pricing, no commission.",
    images: ["/og-image.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();
  const nonce = crypto.randomBytes(16).toString("hex");

  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        {/* Sets the color scheme before first paint (forces light on the homepage) */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }}
        />
      </head>
      <body className={`antialiased ${inter.className}`}>
        <AppMantineProvider theme={theme}>
          <ModalsProvider>
            <UserProvider initialUser={user}>
              <Suspense fallback={null}>
                <NavigationProgressWrapper />
              </Suspense>
              <Notifications />
              {children}
            </UserProvider>
          </ModalsProvider>
        </AppMantineProvider>
      </body>
    </html>
  );
}
