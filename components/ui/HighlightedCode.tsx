"use client";

import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";
import { useTheme } from "next-themes";

interface HighlightedCodeProps {
  code: string;
  language: string;
}

export function HighlightedCode({ code, language }: HighlightedCodeProps) {
  const [highlightedCode, setHighlightedCode] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const { theme, systemTheme } = useTheme();
  const effectiveTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    const highlight = async () => {
      try {
        let normalizedLanguage = language || "text";
        if (normalizedLanguage === "env" || normalizedLanguage === "dotenv") {
          normalizedLanguage = "properties";
        }

        const themeName = effectiveTheme === "dark" ? "github-dark" : "github-light";
        
        const html = await codeToHtml(code.trim(), {
          lang: normalizedLanguage,
          theme: themeName,
        });

        setHighlightedCode(html);
        setIsLoading(false);
      } catch (error) {
        console.error("Error highlighting code:", error);
        setHighlightedCode(`<pre><code>${code}</code></pre>`);
        setIsLoading(false);
      }
    };

    highlight();
  }, [code, language, effectiveTheme]);

  if (isLoading) {
    return (
      <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 rounded-lg p-4 overflow-x-auto mb-4 text-sm font-mono">
        <code>{code}</code>
      </pre>
    );
  }

  return (
    <div
      className="rounded-lg overflow-hidden mb-4 [&_pre]:!m-0 [&_pre]:!p-4 [&_pre]:!overflow-x-auto [&_pre]:text-sm"
      dangerouslySetInnerHTML={{ __html: highlightedCode }}
    />
  );
}
