import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Mandar Tamboli — AWS DevOps Engineer",
  description:
    "AWS DevOps Engineer specializing in EKS, Terraform, CI/CD, and cloud security.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} bg-base font-sans text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
