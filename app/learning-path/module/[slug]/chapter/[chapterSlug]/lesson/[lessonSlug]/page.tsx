import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getModuleBySlug,
  getChaptersByModule,
  getLessonBySlug,
  getNextLesson,
  getPrevLesson,
  getAllModules,
} from "@/lib/content/loaders";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LessonNavigation } from "@/components/course/LessonNavigation";
import { formatTime } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import { LessonCompleteCheckbox } from "@/components/course/LessonCompleteCheckbox";
import remarkGfm from "remark-gfm";
import React from "react";
import dynamic from "next/dynamic";

// Dynamically import client component to avoid SSR issues
const HighlightedCode = dynamic(
  () => import("@/components/ui/HighlightedCode").then((mod) => ({ default: mod.HighlightedCode })),
  { ssr: false }
);

interface PageProps {
  params: Promise<{ slug: string; chapterSlug: string; lessonSlug: string }>;
}

const mdxComponents: Record<string, React.ComponentType<any>> = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h1 className="text-4xl font-bold mt-8 mb-4" {...props} />,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 className="text-3xl font-semibold mt-6 mb-3" {...props} />,
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className="text-2xl font-semibold mt-4 mb-2" {...props} />,
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p className="mb-4 leading-7" {...props} />,
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul className="list-disc list-inside mb-4 space-y-2" {...props} />,
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => <ol className="mb-4" {...props} />,
  li: (props: React.HTMLAttributes<HTMLLIElement>) => <li className="mb-2 leading-7" {...props} />,
  hr: () => <hr className="my-6 border-border" />,
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 dark:border-blue-400 pl-4 pr-4 py-3 my-6 italic text-gray-800 dark:text-gray-200 rounded-r" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement> & { className?: string }) => {
    // If this code is inside a pre block (has language class), let pre handle it
    if (props.className?.includes("language-")) {
      return <code {...props} />;
    }
    // Inline code
    return (
      <code className="bg-gray-100 dark:bg-muted text-gray-900 dark:text-foreground px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
    );
  },
  pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement> & { children?: React.ReactNode }) => {
    // Extract code content and language from the code element child
    if (React.isValidElement(children)) {
      const codeProps = children.props as { className?: string; children?: React.ReactNode };
      const className = codeProps.className || "";
      const match = className.match(/language-(\w+)/);
      const language = match ? match[1] : "text";
      
      // Extract code string
      let code = "";
      if (typeof codeProps.children === "string") {
        code = codeProps.children;
      } else if (Array.isArray(codeProps.children)) {
        code = codeProps.children
          .map((c: unknown) => (typeof c === "string" ? c : String(c)))
          .join("");
      } else if (codeProps.children) {
        code = String(codeProps.children);
      }
      
      if (code) {
        // Use client component for syntax highlighting
        return <HighlightedCode code={code} language={language} />;
      }
    }
    
    // Fallback for pre without code element
    return (
      <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 rounded-lg p-4 overflow-x-auto mb-4 text-sm font-mono" {...props}>
        {children}
      </pre>
    );
  },
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-primary underline hover:text-primary/80" {...props} />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-6">
      <table className="min-w-full divide-y divide-border" {...props} />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-muted" {...props} />
  ),
  tbody: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className="divide-y divide-border" {...props} />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="px-4 py-3 text-left text-sm font-semibold" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="px-4 py-3 text-sm" {...props} />
  ),
};

export default async function LessonPage({ params }: PageProps) {
  const { slug, chapterSlug, lessonSlug } = await params;

  const mod = getModuleBySlug(slug);
  if (!mod) {
    notFound();
  }

  const chapters = getChaptersByModule(mod.id);
  const chapter = chapters.find((c) => c.slug === chapterSlug);
  if (!chapter) {
    notFound();
  }

  const lessonData = getLessonBySlug(slug, chapterSlug, lessonSlug);
  if (!lessonData) {
    notFound();
  }

  const { metadata: lesson, content } = lessonData;
  const prevLesson = getPrevLesson(lesson);
  const nextLesson = getNextLesson(lesson);
  
  const prevModule = prevLesson ? getAllModules().find(m => m.id === prevLesson.moduleId) : null;
  const nextModule = nextLesson ? getAllModules().find(m => m.id === nextLesson.moduleId) : null;
  const prevChapter = prevLesson && prevModule ? getChaptersByModule(prevModule.id).find(c => c.id === prevLesson.chapterId) : null;
  const nextChapter = nextLesson && nextModule ? getChaptersByModule(nextModule.id).find(c => c.id === nextLesson.chapterId) : null;

  return (
    <div className="container py-12">
      <Link href={`/learning-path/module/${mod.slug}`}>
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Module
        </Button>
      </Link>

      <div className="max-w-4xl mx-auto">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <Badge variant="outline">Module {mod.order}</Badge>
              <Badge variant="outline">Chapter {chapter.order}</Badge>
              <Badge>{lesson.difficulty}</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{lesson.description}</p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>{formatTime(lesson.estimatedMinutes)} read</span>
              <LessonCompleteCheckbox lessonId={lesson.id} />
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <MDXRemote 
              source={content} 
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                },
              }}
            />
          </div>

          <LessonNavigation
            currentLesson={lesson}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
            module={mod}
            currentChapter={chapter}
            prevModule={prevModule || mod}
            prevChapter={prevChapter || chapter}
            nextModule={nextModule || mod}
            nextChapter={nextChapter || chapter}
          />
        </article>
      </div>
    </div>
  );
}
