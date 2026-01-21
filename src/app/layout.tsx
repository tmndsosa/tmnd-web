import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import NextTopLoader from "nextjs-toploader";
import Image from "next/image";
import UserProvider from "@/providers/UserProvider";

export const metadata: Metadata = {
  title: "The Mechanic Next Door Sosa",
  description:
    "At The Next Door Mechanic, we specialize in providing high-quality vehicle maintenance and repair services with convenience and reliability. Our mission is to keep your car running smoothly by delivering expert services directly to your location.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="relative">
      <body className={``}>
        <ReactQueryProvider>
          <Toaster />
          <NextTopLoader color="#114084" showSpinner={false} />
          <div className="fixed inset-0 pointer-events-none z-10 mix-blend-overlay">
            <Image
              src={"/noise.svg"}
              height={2000}
              width={1440}
              className="w-full h-full object-cover"
              alt="noise"
            />
          </div>
          <UserProvider>
            <main className="flex flex-col w-full relative bg-primary min-h-screen">
              {children}
            </main>
          </UserProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
