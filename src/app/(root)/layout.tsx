import Navbar from "@/components/root/Navbar";
import Footer from "@/components/root/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col w-full relative grow min-h-screen">
      <Navbar />
      <div className="flex-1"> {children}</div>
      <Footer />
    </div>
  );
}
