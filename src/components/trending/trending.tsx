/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

import "./style.css";
import { CardPen_2 } from "../shared/cardPen";

export const Trending = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const [sliderRef, instanceRef] = useKeenSlider({
    mode: "free-snap",
    drag: false,
    slideChanged(slider) {
      console.log(slider.track.details.rel);
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    slides: {
      origin: "center",
      perView: "auto",
      spacing: 15,
    },
  });

  return (
    <>
      <div className="navigation-wrapper">
        <div ref={sliderRef} className="keen-slider pt-[4rem]">
          {/* slider 1 */}
          <div
            className={`keen-slider__slide min-w-[1000px] ${
              currentSlide === 0 ? "" : "opacity-10"
            }`}
          >
            <div className="">
              {/* cards arriba */}
              <div className="flex gap-3">
                <CardPen_2></CardPen_2>

                <CardPen_2></CardPen_2>
              </div>

              {/* cards abajo */}
              <div className="flex gap-3">
                <CardPen_2></CardPen_2>

                <CardPen_2></CardPen_2>
              </div>
            </div>
          </div>

          {/* slider 1 */}
          <div
            className={`keen-slider__slide min-w-[1000px] ${
              currentSlide === 1 ? "" : "opacity-10"
            }`}
          >
            <div className="">
              {/* cards arriba */}
              <div className="flex gap-3">
                <CardPen_2></CardPen_2>
                <CardPen_2></CardPen_2>
              </div>

              {/* cards abajo */}
              <div className="flex gap-3">
                <CardPen_2></CardPen_2>
                <CardPen_2></CardPen_2>
              </div>
            </div>
          </div>

          {/* slider 1 */}
          <div
            className={`keen-slider__slide min-w-[1000px] ${
              currentSlide === 2 ? "" : "opacity-10"
            }`}
          >
            <div className="">
              {/* cards arriba */}
              <div className="flex gap-3">
                <CardPen_2></CardPen_2>
                <CardPen_2></CardPen_2>
              </div>

              {/* cards abajo */}
              <div className="flex gap-3">
                <CardPen_2></CardPen_2>
                <CardPen_2></CardPen_2>
              </div>
            </div>
          </div>
        </div>

        {loaded && instanceRef.current && (
          <>
            <Arrow
              left
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.prev()
              }
              disabled={currentSlide === 0}
            />

            <Arrow
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.next()
              }
              disabled={
                currentSlide ===
                instanceRef.current.track.details.slides.length - 1
              }
            />
          </>
        )}
      </div>
    </>
  );
};

function Arrow(props: any) {
  const disabled = props.disabled ? " arrow--disabled" : "";
  return (
    <svg
      onClick={props.onClick}
      className={`arrow ${
        props.left ? "arrow--left" : "arrow--right"
      } ${disabled}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      {props.left && (
        <path d="M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z" />
      )}
      {!props.left && (
        <path d="M5 3l3.057-3 11.943 12-11.943 12-3.057-3 9-9z" />
      )}
    </svg>
  );
}
