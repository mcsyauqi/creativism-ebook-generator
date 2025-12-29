"use client";

import { ChapterContent } from "@/types/ebook";
import { Check, Loader2 } from "lucide-react";

interface GenerationProgressProps {
  chapters: { id: number; title: string }[];
  generatedChapters: ChapterContent[];
  currentChapter: number;
  isGenerating: boolean;
}

export default function GenerationProgress({
  chapters,
  generatedChapters,
  currentChapter,
  isGenerating,
}: GenerationProgressProps) {
  const progress = (generatedChapters.length / chapters.length) * 100;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Generating Content</h3>
        <span className="text-sm text-gray-500">
          {generatedChapters.length} / {chapters.length} chapters
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
        <div
          className="bg-primary h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-3">
        {chapters.map((chapter) => {
          const isGenerated = generatedChapters.some(
            (gc) => gc.chapterId === chapter.id
          );
          const isCurrent = currentChapter === chapter.id && isGenerating;

          return (
            <div
              key={chapter.id}
              className={`flex items-center p-3 rounded-lg transition-colors ${
                isGenerated
                  ? "bg-green-50"
                  : isCurrent
                  ? "bg-primary/5"
                  : "bg-gray-50"
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                  isGenerated
                    ? "bg-green-500 text-white"
                    : isCurrent
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {isGenerated ? (
                  <Check className="h-5 w-5" />
                ) : isCurrent ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <span className="text-sm font-medium">{chapter.id}</span>
                )}
              </div>

              <div className="flex-1">
                <p
                  className={`font-medium ${
                    isGenerated
                      ? "text-green-700"
                      : isCurrent
                      ? "text-primary"
                      : "text-gray-600"
                  }`}
                >
                  {chapter.title}
                </p>
                {isCurrent && (
                  <p className="text-xs text-primary/70">
                    Generating content with AI...
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {isGenerating && (
        <div className="mt-6 p-4 bg-secondary/10 rounded-lg">
          <p className="text-sm text-secondary-700 flex items-center">
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Please wait while AI generates professional content for your ebook...
          </p>
        </div>
      )}
    </div>
  );
}
