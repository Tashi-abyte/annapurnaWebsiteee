/* cspell:disable */
"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface BlockRevealProps {
  text: string;
  blockColor?: string;
  textColor?: string;
  fontSize?: string;
  className?: string;
  delay?: number;
}

const BlockRevealText: React.FC<BlockRevealProps> = ({
  text,
  blockColor = "#3e7544",
  textColor = "#fff",
  fontSize = "text-4xl",
  className = "",
  delay = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current || !blockRef.current || !textRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
          end: "bottom 10%",
          // play: Plays once when entering from top and stays. Much better for scroll performance.
          toggleActions: "play none none none",
        },
      });

      // Reset states
      tl.set(textRef.current, { opacity: 0 }).set(blockRef.current, {
        scaleX: 0,
        transformOrigin: "left",
      });

      // The Animation Sequence
      tl.to(blockRef.current, {
        scaleX: 1,
        duration: 0.5,
        ease: "power4.inOut",
        delay: delay,
      })
        .set(textRef.current, { opacity: 1 })
        .to(blockRef.current, {
          scaleX: 0,
          transformOrigin: "right",
          duration: 0.5,
          ease: "power4.inOut",
        });
    }, containerRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-block overflow-hidden py-1 ${className}`}
    >
      <h2
        ref={textRef}
        className={`${fontSize} font-bold leading-tight`}
        style={{ color: textColor }}
      >
        {text}
      </h2>
      <div
        ref={blockRef}
        className="absolute inset-0 z-10"
        style={{ backgroundColor: blockColor }}
      />
    </div>
  );
};

export default BlockRevealText;
