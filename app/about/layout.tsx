
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Presign Technologies",
  description:
    "Learn more about Presign Technologies, our vision, expertise, values, and commitment to delivering innovative and reliable solutions.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Presign Technologies",
    description:
      "Discover Presign Technologies, our mission, vision, and commitment to excellence.",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-1 flex-col antialiased">
      {children}
    </div>
  );
}
