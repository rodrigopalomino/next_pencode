import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { Button } from "../ui/button";
import SidebarIcon_1 from "@/assets/sidebar_1.svg";
import { Separator } from "@radix-ui/react-separator";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import FiltersIcon from "@/assets/filters.svg";
import TagsIcon from "@/assets/tags.svg";
import Icono1 from "@/assets/icono1.svg";
import Icono2 from "@/assets/icono2.svg";
import Flecha from "@/assets/flecha.svg";

import { CardPen_1 } from "../shared/cardPen";
import Link from "next/link";

export const YourWork = () => {
  return (
    <>
      <div className="flex flex-col w-[73rem]">
        <div className="flex justify-between">
          <ToggleGroup type="single" className="text-[#717790]">
            <ToggleGroupItem value="create" className="min-w-max text-[1.1rem]">
              <span>Create</span>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="pens"
              className="min-w-max text-[1.1rem] text-white"
            >
              <span>Pens</span>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="collections"
              className="min-w-max text-[1.1rem]"
            >
              <span>Collections</span>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="deleted"
              className="min-w-max text-[1.1rem]"
            >
              <span>Deleted</span>
            </ToggleGroupItem>
          </ToggleGroup>

          <Link href="pen">
            <Button
              variant="sidebar_2"
              className="rounded-none text-[0.8rem] p-0 px-2 py-1 h-max"
            >
              <SidebarIcon_1 className="text-white !w-[0.74rem] !h-[0.74rem]" />
              New Pen
            </Button>
          </Link>
        </div>

        <Separator className="!h-[0.14rem] bg-gradient-to-r from-[#21afe7] via-[#e9d45b]  to-[#21afe7]" />

        <div className="bg-[#1e1f26] h-12 rounded-b-sm flex justify-between items-center px-2 mb-3">
          <div className="flex">
            <div className="flex items-center me-[0.5rem]">
              <Input
                placeholder="Search for..."
                className="border-none bg-[#2c303a] rounded-e-none h-7 w-[8rem]"
              ></Input>
              <Button
                variant="button_1"
                size="button_1"
                className="rounded-s-none"
              >
                Search
              </Button>
            </div>
            <Button variant="button_1" size="button_1" className="me-[0.5rem]">
              <FiltersIcon />
              Filters
            </Button>
            <Button variant="button_1" size="button_1">
              <TagsIcon className=" text-white" />
              Tags
            </Button>
          </div>

          <div className="flex gap-1">
            <ToggleGroup type="single">
              <ToggleGroupItem
                value="create"
                className="bg-[#444857] h-7 me-[1px] px-3 !rounded-[2px] rounded-s-none w-2 text-[]"
              >
                <Icono1></Icono1>
              </ToggleGroupItem>
              <ToggleGroupItem
                value="pens"
                className="bg-[#444857] h-7 px-3 !rounded-[2px] rounded-s-none"
              >
                <Icono2></Icono2>
              </ToggleGroupItem>
            </ToggleGroup>
            <Select defaultValue="created">
              <SelectTrigger className="w-max !h-7 border-0 bg-[#2c303a] !rounded-[2px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created">Date Created</SelectItem>
                <SelectItem value="update">Date Update</SelectItem>
                <SelectItem value="popularity">Popularity</SelectItem>
              </SelectContent>
            </Select>
            <ToggleGroup type="single">
              <ToggleGroupItem
                value="create"
                className="bg-[#444857] h-7 me-[1px] px-3 !rounded-[2px] rounded-s-none w-2"
              >
                <Flecha className="size-3"></Flecha>
              </ToggleGroupItem>
              <ToggleGroupItem
                value="pens"
                className="bg-[#444857] h-7 px-3 !rounded-[2px] rounded-s-none"
              >
                <Flecha className="size-3 rotate-180"></Flecha>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>

        <div className="h-[63vh]">
          <Carousel opts={{}} className="w-[100%] h-full pt-1">
            <CarouselContent className="">
              {Array.from({ length: 5 }).map((_, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="h-full">
                    {/* card arriba */}
                    <CardPen_1></CardPen_1>

                    {/* card abajo */}
                    <CardPen_1></CardPen_1>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </>
  );
};
