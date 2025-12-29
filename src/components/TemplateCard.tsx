"use client";

import { EbookTemplate } from "@/types/ebook";
import { BookOpen, Check } from "lucide-react";

interface TemplateCardProps {
  template: EbookTemplate;
  isSelected: boolean;
  onSelect: () => void;
}

export default function TemplateCard({
  template,
  isSelected,
  onSelect,
}: TemplateCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`card cursor-pointer transition-all duration-200 hover:shadow-xl ${
        isSelected
          ? "ring-2 ring-primary border-primary"
          : "hover:border-primary/30"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`p-3 rounded-lg ${
            isSelected ? "bg-primary" : "bg-primary/10"
          }`}
        >
          <BookOpen
            className={`h-6 w-6 ${isSelected ? "text-white" : "text-primary"}`}
          />
        </div>
        {isSelected && (
          <div className="bg-primary text-white p-1 rounded-full">
            <Check className="h-4 w-4" />
          </div>
        )}
      </div>

      <span className="inline-block px-2 py-1 bg-secondary/10 text-secondary-700 text-xs font-medium rounded-full mb-3">
        {template.category}
      </span>

      <h3 className="text-lg font-bold text-gray-900 mb-2">{template.title}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {template.description}
      </p>

      <div className="border-t pt-4">
        <p className="text-xs text-gray-500 mb-2 font-medium">
          {template.chapters.length} Chapters:
        </p>
        <div className="space-y-1">
          {template.chapters.slice(0, 3).map((chapter) => (
            <div
              key={chapter.id}
              className="text-xs text-gray-600 flex items-center"
            >
              <span className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mr-2 flex-shrink-0">
                {chapter.id}
              </span>
              <span className="truncate">{chapter.title}</span>
            </div>
          ))}
          {template.chapters.length > 3 && (
            <p className="text-xs text-gray-400 ml-7">
              +{template.chapters.length - 3} more chapters...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
