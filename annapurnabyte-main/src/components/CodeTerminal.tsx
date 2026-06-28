import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const CodeTerminal: React.FC = () => {
  const [text, setText] = useState("");
  const fullText = `const AnnapurnaByte = {
  born: "Nepal",
  builtFor: "The World",
  
  mission: async () => {
    await deploy({
      quality: "Maximum",
      speed: "Blazing",
      bureaucracy: 0
    });
  }
};`;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto bg-neutral-900 rounded-lg shadow-2xl overflow-hidden font-mono text-sm leading-relaxed">
      <div className="flex items-center gap-2 px-4 py-3 bg-neutral-800">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <div className="ml-2 text-xs text-neutral-400">index.ts</div>
      </div>
      <div className="p-6 text-blue-300">
        <pre className="whitespace-pre-wrap">
          <code
            dangerouslySetInnerHTML={{
              __html: text
                .replace(/".*?"/g, '<span class="text-green-400">$&</span>')
                .replace(
                  /\b(const|async|await)\b/g,
                  '<span class="text-purple-400">$&</span>',
                )
                .replace(/:/g, '<span class="text-white">:</span>')
                .replace(/[{}()]/g, '<span class="text-yellow-400">$&</span>'),
            }}
          />
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-blue-400 align-middle ml-1"
          />
        </pre>
      </div>
    </div>
  );
};
