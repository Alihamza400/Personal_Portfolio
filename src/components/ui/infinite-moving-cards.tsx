"use client";

import { cn } from "../../utils/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    quote: string;
    name: string;
    title: string;
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards",
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse",
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "30s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "60s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "120s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {items.map((item, idx) => (
          <li
            className="relative w-[350px] max-w-full shrink-0 rounded-[2rem] border border-white/10 bg-neutral-950 px-8 py-10 md:w-[500px] transition-all duration-500 hover:border-amber-500/30 group/card"
            key={item.name}
          >
            <blockquote>
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-amber-500/20 to-blue-500/20 opacity-0 blur-2xl transition duration-500 group-hover/card:opacity-100"
              ></div>
              <span className="relative z-20 text-lg md:text-xl leading-[1.6] font-medium tracking-tight text-white">
                "{item.quote}"
              </span>
              <div className="relative z-20 mt-8 flex flex-row items-center border-t border-white/10 pt-6">
                <div className="h-10 w-1 bg-amber-600 mr-4 rounded-full" />
                <span className="flex flex-col gap-1">
                  <span className="text-base md:text-lg leading-[1.2] font-bold text-amber-500 uppercase tracking-widest">
                    {item.name}
                  </span>
                  <span className="text-xs md:text-sm leading-[1.6] font-medium text-neutral-400 italic">
                    {item.title}
                  </span>
                </span>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
