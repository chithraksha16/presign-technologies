
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Presign Technologies",
  description:
    "Get in touch with Presign Technologies to discuss your project requirements, explore our solutions, and discover how we can help your business.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Presign Technologies",
    description:
      "Have a project in mind? Contact Presign Technologies and let's discuss how we can work together.",
    type: "website",
  },
};

export default function ContactLayout({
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
