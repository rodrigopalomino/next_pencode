"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";

import SidebarIcon_1 from "@/assets/sidebar_1.svg";
import SidebarIcon_2 from "@/assets/sidebar_2.svg";

const items_public = [
  { title: "Search Pens", url: "/search" },
  { title: "Challenges", url: "/challenges" },
  { title: "Spark", url: "/spark" },
];

const items_private_1 = [
  { title: "Your Work", url: "/your-work" },
  { title: "Activity", url: "/activity" },
  { title: "Assets", url: "/assets" },
  { title: "Bookmarks", url: "/bookmarks" },
];

const items_private_2 = [
  { title: "Following", url: "/following" },
  { title: "Trending", url: "/trending" },
  { title: "Challenges", url: "/challenges" },
  { title: "Spark", url: "/spark" },
];

export function AppSidebar() {
  const user = useAuthStore((s) => s.user);
  // const logged = Boolean(user);
  const logged = false;

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          {/* LOGO */}
          <SidebarGroupLabel className="flex justify-center py-6">
            <Image src="/logo.svg" alt="Logo" width={155} height={155} />
          </SidebarGroupLabel>

          {/* --- BLOQUE CREATE / START CODING --- */}
          {logged ? (
            <>
              <span className="font-bold text-xs text-sidebar-foreground/70">
                CREATE aca
              </span>

              <div className="flex justify-center flex-col mt-2 mb-4">
                <Button
                  variant="sidebar_2"
                  size="sidebar_2"
                  className="group/icon_1 rounded-b-none"
                >
                  <SidebarIcon_1 className="text-sidebar-foreground/35  group-hover/icon_1:text-sidebar-primary" />
                  Pen
                </Button>

                <Button
                  variant="sidebar_2"
                  size="sidebar_2"
                  className="mt-0.5 group/icon_2 rounded-t-none"
                >
                  <SidebarIcon_2 className="text-sidebar-foreground/35 group-hover/icon_2:text-purple-400" />
                  Collection
                </Button>
              </div>
            </>
          ) : (
            <>
              <span className="font-bold text-xs text-sidebar-foreground/60 text-center mt-3">
                TRY OUR ONLINE EDITOR
              </span>

              <div className="flex justify-center mt-2 mb-4 overflow-hidden">
                <div className="flex max-w-max rounded-md bg-linear-to-tr from-[#09e026] via-[#e9d45b] to-blue-300 p-[3px] shadow-lg">
                  <Button variant="sidebar_1" size="sidebar_1">
                    Start Coding
                  </Button>
                </div>
              </div>
            </>
          )}

          {/* --- MENÚ --- */}
          <SidebarGroupContent>
            <SidebarMenu>
              {logged
                ? items_private_1.map((i) => <MenuItem key={i.title} {...i} />)
                : items_public.map((i) => <MenuItem key={i.title} {...i} />)}

              {logged && <div className="mt-4" />}

              {logged &&
                items_private_2.map((i) => <MenuItem key={i.title} {...i} />)}

              {/* PRO TAG */}
              <SidebarMenuItem className="mt-5">
                <SidebarMenuButton asChild>
                  <a href="#">
                    <span className="text-lg">
                      CodePen
                      <Badge
                        variant="warning"
                        className="ms-2 font-bold"
                        style={{ fontSize: "12px" }}
                      >
                        PRO
                      </Badge>
                    </span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function MenuItem({ title, url }: { title: string; url: string }) {
  return (
    <SidebarMenuItem className="hover:bg-brand-yellow">
      <SidebarMenuButton asChild>
        <a href={url} className="block w-full">
          <span className="text-lg">{title}</span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
