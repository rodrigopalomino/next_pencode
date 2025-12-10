"use client";
/* eslint-disable @next/next/no-img-element */
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "../ui/button";

import IconCorazon from "@/assets/corazon.svg";
import IconComentario from "@/assets/comentario.svg";
import IconOjos from "@/assets/ojos.svg";
import TresPuntos from "@/assets/3puntos.svg";
import ImgCard from "@/../../public/card.png";

import "@/styles/cardPen.css";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export const CardPen_1 = () => {
  return (
    <Link href="/pen">
      <Card id="card_1" className="mb-6 border-0 rounded-[10px] p-0">
        <div id="cuadro_1"></div>
        <CardContent id="cardContent_1" className="h-[18.5rem] p-0">
          <div className="flex justify-center pt-3">
            <Image
              src={ImgCard}
              alt="Vista previa del proyecto"
              className="w-[92%] rounded-[8px]"
            />
          </div>
          <CardContent className="pt-3  ms-2">
            <div className="text-white font-bold flex justify-between mb-2">
              <p>Cafetera animada</p>
              <TresPuntos className="w-[1.3rem] h-[1.3rem] text-[#5a5f73]"></TresPuntos>
            </div>
            <div className="flex gap-1">
              <Button variant="button_1" size="button_1" className="gap-[2px]">
                <IconCorazon className="!w-[0.8rem] !h-[0.8rem]"></IconCorazon>
                <span>1</span>
              </Button>
              <Button variant="button_1" size="button_1" className="gap-[2px]">
                <IconComentario className="!w-[0.8rem] !h-[0.8rem]"></IconComentario>
                <span>1</span>
              </Button>
              <Button variant="button_1" size="button_1" className="gap-[2px]">
                <IconOjos className="!w-[0.8rem] !h-[0.8rem]"></IconOjos>
                <span>1</span>
              </Button>
            </div>
          </CardContent>
        </CardContent>
      </Card>
    </Link>
  );
};

const variants = {
  hidden: { opacity: 0, y: -10 },
  visible: () => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1,
      duration: 0.2,
      ease: "easeOut",
    },
  }),
};

export const CardPen_2 = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      id="card_2"
      className="w-1/2 mb-6 bg-[#1e1f26] border-0 rounded-[10px] p-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div id="cuadro_2"></div>

      <CardContent id="cardContent_2" className="h-[24rem] p-0">
        <div className="flex justify-center pt-5">
          <Image
            src={ImgCard}
            alt="Vista previa del proyecto"
            className="w-[92%] rounded-[8px]"
          />
        </div>
        <CardContent className="pt-3">
          <div className="flex justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://assets.codepen.io/605876/internal/avatars/users/default.png"
                alt="icono usuario"
                width={42}
                height={42}
                className="rounded-[5px]"
              />
              <div className="flex flex-col">
                <span className="text-white font-bold text-[17px]">
                  Este es un titulo
                </span>
                <span className="text-[#7f838d] text-[14px]">
                  rodrigo palomino
                </span>
              </div>
            </div>
            <div>
              <TresPuntos className="w-[1.4rem] h-[1.4rem] text-[#5a5f73]"></TresPuntos>
            </div>
          </div>

          <motion.div
            id="vista"
            className="flex gap-1.5 mt-2"
            initial="hidden"
            animate={hovered ? "visible" : "hidden"}
          >
            {[IconCorazon, IconComentario, IconOjos].map((Icon, i) => (
              <motion.div key={i} variants={variants}>
                <Button
                  variant="button_1"
                  size="button_1"
                  className="gap-[2px]"
                >
                  <Icon className="!w-[0.8rem] !h-[0.8rem]"></Icon>
                  <span>1</span>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </CardContent>
      </CardContent>
    </Card>
  );
};
