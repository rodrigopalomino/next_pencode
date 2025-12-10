"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SearchIcon from "@/assets/search.svg";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";

export const NavbarMain = () => {
  const pathName = usePathname();
  const router = useRouter();

  useEffect(() => {
    console.log("layout");
    console.log("aca pathName =>", pathName);
  }, [pathName]);

  const user = useAuthStore((s) => s.user);
  const logged = Boolean(user);

  return (
    <>
      <div
        className="h-18 bg-black m-0 p-0 px-3 flex items-center justify-between"
        style={{ width: "calc(100vw - 11.5rem)" }}
      >
        {logged ? (
          <div className="flex gap-px">
            <Link href="/your-work">
              <Button
                variant="navbar_1"
                size="navbar_1"
                className={`group/icon_1 rounded-e-none ${
                  pathName === "/your-work"
                    ? "bg-[#444857] pointer-events-none"
                    : "border-[#191a1f]"
                } text-white`}
              >
                Your Work
              </Button>
            </Link>

            <Link href="/following">
              <Button
                variant="navbar_1"
                size="navbar_1"
                className={`group/icon_1 rounded-e-none rounded-s-none ${
                  pathName === "/following"
                    ? "bg-[#444857] pointer-events-none"
                    : "border-[#191a1f]"
                } text-white`}
              >
                Following
              </Button>
            </Link>

            <Link href="/trending">
              <Button
                variant="navbar_1"
                size="navbar_1"
                className={`group/icon_1 rounded-s-none ${
                  pathName === "/trending"
                    ? "bg-[#444857] pointer-events-none"
                    : "border-[#191a1f]"
                } text-white`}
              >
                Trending
              </Button>
            </Link>
          </div>
        ) : (
          <></>
        )}

        <div className="relative w-[20rem]">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-[#717790] w-5 h-5" />
          <Input
            type="text"
            placeholder="Search CodePen..."
            className="bg-[#252830] border-none h-12 pl-12 font-bold text-white placeholder:text-[1rem] placeholder:text-[#868ca0] w-full"
          />
        </div>

        {logged ? (
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Avatar className="rounded-sm w-11 h-11">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#252830] border-0 text-white font-bold">
                {/* <DropdownMenuLabel>Your Work</DropdownMenuLabel> */}
                {/* <DropdownMenuSeparator /> */}
                <DropdownMenuItem>Your Work</DropdownMenuItem>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>New Pen</DropdownMenuItem>
                <DropdownMenuItem>New Collection</DropdownMenuItem>
                <div className="flex justify-center">
                  <DropdownMenuSeparator className="w-[90%]" />
                </div>
                <DropdownMenuItem>Asset Managet</DropdownMenuItem>
                <DropdownMenuItem>Embed Theme Builder</DropdownMenuItem>
                <DropdownMenuItem>Upgrade to</DropdownMenuItem>
                <div className="flex justify-center">
                  <DropdownMenuSeparator className="w-[90%]" />
                </div>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <div className="flex justify-center">
                  <DropdownMenuSeparator className="w-[90%]" />
                </div>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Log Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="">
            {pathName === "/signup" ? (
              <></>
            ) : (
              <Button
                variant={"default"}
                className="me-3"
                onClick={() => {
                  router.push("signup");
                }}
              >
                Sign Up
              </Button>
            )}

            {pathName === "/login" ? (
              <></>
            ) : (
              <Button
                variant={"default"}
                onClick={() => {
                  router.push("login");
                }}
              >
                Log In
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  );
};
