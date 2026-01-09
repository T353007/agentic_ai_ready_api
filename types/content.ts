export interface ModuleMetadata {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  estimatedHours: number;
  prerequisites: string[];
  learningObjectives: string[];
  icon?: string;
}

export interface ChapterMetadata {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  moduleId: string;
}

export interface LessonMetadata {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  chapterId: string;
  moduleId: string;
  prerequisites: string[];
  estimatedMinutes: number;
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
}

export interface LessonContent {
  metadata: LessonMetadata;
  content: string;
}

export interface SearchResult {
  type: "lesson" | "module";
  id: string;
  title: string;
  description: string;
  url: string;
  moduleId?: string;
  chapterId?: string;
}
