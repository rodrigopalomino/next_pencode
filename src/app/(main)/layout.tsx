import type { Metadata } from "next";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/SidebarMain";
import { NavbarMain } from "@/components/NavbarMain";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mi Proyecto Profesional",
  description: "Sistema desarrollado con Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex">
        <aside>
          <AppSidebar />
        </aside>

        <div className="flex flex-col flex-1">
          <header>
            <NavbarMain />
          </header>

          <main className="flex-1 overflow-x-hidden px-4 py-6 flex justify-center">
            {children}
          </main>

          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
}
