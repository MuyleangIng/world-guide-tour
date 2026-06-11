import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
// import { NetworkWatcher } from "@/components/system/NetworkWatcher";

export default function PublicLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* <NetworkWatcher /> */}
      <Header />

      <main className="pb-24 md:pb-0">{children}</main>

      <Footer />
    </div>
  );
}