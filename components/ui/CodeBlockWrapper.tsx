"use client";

import { CodeBlock } from "./CodeBlock";

interface CodeBlockWrapperProps {
  code: string;
  language: string;
}

export function CodeBlockWrapper({ code, language }: CodeBlockWrapperProps) {
  return <CodeBlock code={code} language={language} />;
}
