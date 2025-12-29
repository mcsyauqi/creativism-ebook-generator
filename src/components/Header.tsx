"use client";

import { BookOpen } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Ebook Generator</h1>
              <p className="text-xs text-gray-500">by Creativism</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-secondary/10 text-secondary-700 text-sm font-medium rounded-full">
              Internal Tool
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
