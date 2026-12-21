
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";



export const metadata: Metadata = {
  title: "Our Services | Presign Technologies",
  description:
    "Explore the services offered by Presign Technologies. Discover our expertise, solutions, and commitment to delivering quality and innovation.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services | Presign Technologies",
    description:
      "Discover innovative solutions and professional services from Presign Technologies.",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
    >
      {children}
    </div>
  );
}
