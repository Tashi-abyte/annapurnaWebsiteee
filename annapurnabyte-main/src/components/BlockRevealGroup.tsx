/* cspell:disable */
"use client";

import React from "react";
import BlockRevealText from "./BlockRevealText";

interface BlockRevealGroupProps {
  lines: string[];
  blockColor?: string;
  textColor?: string;
  fontSize?: string;
  className?: string;
  staggerDelay?: number;
}

export const BlockRevealGroup: React.FC<BlockRevealGroupProps> = ({
  lines,
  blockColor = "#3e7544",
  textColor = "#fff",
  fontSize = "text-5xl md:text-7xl",
  className = "",
  staggerDelay = 0.6, // Adjust for timing between lines
}) => {
  return (
    <div className={`flex flex-col items-start gap-2 ${className}`}>
      {lines.map((line, index) => (
        <BlockRevealText
          key={index}
          text={line}
          blockColor={blockColor}
          textColor={textColor}
          fontSize={fontSize}
          delay={index * staggerDelay}
        />
      ))}
    </div>
  );
};
