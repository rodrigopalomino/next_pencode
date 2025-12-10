import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";
import PenIcon from "@/assets/pen.svg";
import LapizIcon from "@/assets/lapiz.svg";
import SettingsIcon from "@/assets/settings.svg";

import Navbar1Icon from "@/assets/navbar_1.svg";
import Navbar2Icon from "@/assets/navbar_2.svg";
import Navbar3Icon from "@/assets/navbar_3.svg";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export const NavbarEditor = () => {
  return (
    <>
      <div
        className="h-18 bg-black m-0 p-0 px-3 flex items-center justify-between"
        style={{ width: "100vw" }}
      >
        {/* Lado Izquierdo */}
        <div className="flex items-center gap-2">
          <Link href="/following">
            <PenIcon className="w-[2.5rem] h-[2.5rem]" />
          </Link>
          <div className="cla">
            <div className="flex items-center gap-2">
              <span className="text-[1.2rem] font-bold">Untitled</span>
              <LapizIcon className="w-[15px] h-[15px]"></LapizIcon>
            </div>
            <span className="text-[15px]">rodrigo palomino</span>
          </div>
        </div>

        {/* Lado Derecho */}
        <div className="flex gap-2">
          <Button variant="navbar_2" size="navbar_2">
            <Navbar1Icon></Navbar1Icon>
            Save
          </Button>
          <Button variant="navbar_2" size="navbar_2">
            <SettingsIcon></SettingsIcon>
            Settings
          </Button>
          <Button variant="navbar_2" size="navbar_2">
            <Navbar2Icon></Navbar2Icon>
          </Button>
          <Button variant="navbar_2" size="navbar_2">
            <Navbar3Icon></Navbar3Icon>
          </Button>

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
      </div>
    </>
  );
};
// #444857
