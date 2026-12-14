import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VEYRA — Creative Without Limits",
  description:
    "VEYRA by CHBW is a cross-platform creative studio for drawing, painting, designing, editing and bringing ideas to life.",
  applicationName: "VEYRA",
  keywords: [
    "Veyra",
    "CHBW",
    "Digital Art",
    "Digital Drawing",
    "Graphic Design",
    "Creative Software",
    "Digital Painting",
    "Image Editing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}