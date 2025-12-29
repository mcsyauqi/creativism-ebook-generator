"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import TemplateCard from "@/components/TemplateCard";
import CustomizationForm from "@/components/CustomizationForm";
import GenerationProgress from "@/components/GenerationProgress";
import LeadGateForm from "@/components/LeadGateForm";
import { PDFViewerWrapper, PDFDownloadButton } from "@/components/pdf/PDFViewer";
import { ebookTemplates } from "@/data/templates";
import {
  EbookTemplate,
  CustomizationOptions,
  ChapterContent,
  LeadData,
} from "@/types/ebook";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RefreshCw,
} from "lucide-react";

type Step = "select" | "customize" | "generate" | "leadgate" | "preview";

export default function Home() {
  const [step, setStep] = useState<Step>("select");
  const [selectedTemplate, setSelectedTemplate] = useState<EbookTemplate | null>(null);
  const [customization, setCustomization] = useState<CustomizationOptions>({});
  const [generatedChapters, setGeneratedChapters] = useState<ChapterContent[]>([]);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLeadGate] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleTemplateSelect = (template: EbookTemplate) => {
    setSelectedTemplate(template);
  };

  const handleNextFromSelect = () => {
    if (selectedTemplate) {
      setStep("customize");
    }
  };

  const generateChapter = async (
    chapter: { id: number; title: string },
    template: EbookTemplate
  ): Promise<ChapterContent> => {
    const response = await fetch("/api/generate-chapter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        ebookTitle: template.title,
        customization,
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to generate chapter ${chapter.id}`);
    }

    return response.json();
  };

  const generateAllChapters = useCallback(async () => {
    if (!selectedTemplate) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedChapters([]);

    try {
      for (const chapter of selectedTemplate.chapters) {
        setCurrentChapter(chapter.id);
        const content = await generateChapter(chapter, selectedTemplate);
        setGeneratedChapters((prev) => [...prev, content]);
      }
      // Auto proceed to next step when done
      setStep(showLeadGate ? "leadgate" : "preview");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsGenerating(false);
      setCurrentChapter(0);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTemplate, customization, showLeadGate]);

  const handleNextFromCustomize = () => {
    setStep("generate");
    generateAllChapters();
  };

  const handleLeadSubmit = async (data: LeadData) => {
    setIsDownloading(true);
    try {
      // Track download via Zapier
      await fetch("/api/track-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          templateTitle: selectedTemplate?.title,
        }),
      });
      setStep("preview");
    } catch (err) {
      console.error("Failed to track download:", err);
      setStep("preview"); // Still proceed even if tracking fails
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSkipLeadGate = () => {
    setStep("preview");
  };

  const handleReset = () => {
    setStep("select");
    setSelectedTemplate(null);
    setCustomization({});
    setGeneratedChapters([]);
    setCurrentChapter(0);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-2">
            {[
              { id: "select", label: "Select Template" },
              { id: "customize", label: "Customize" },
              { id: "generate", label: "Generate" },
              { id: "preview", label: "Preview & Download" },
            ].map((s, i, arr) => (
              <div key={s.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                    step === s.id ||
                    arr.findIndex((x) => x.id === step) > i ||
                    (step === "leadgate" && s.id === "generate")
                      ? "bg-primary text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`ml-2 text-sm hidden sm:inline ${
                    step === s.id ? "text-primary font-medium" : "text-gray-500"
                  }`}
                >
                  {s.label}
                </span>
                {i < arr.length - 1 && (
                  <div className="w-8 sm:w-16 h-0.5 bg-gray-200 mx-2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step: Select Template */}
        {step === "select" && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Pilih Template Ebook
              </h2>
              <p className="text-gray-600">
                Pilih salah satu template untuk memulai generate ebook Anda
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {ebookTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  isSelected={selectedTemplate?.id === template.id}
                  onSelect={() => handleTemplateSelect(template)}
                />
              ))}
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleNextFromSelect}
                disabled={!selectedTemplate}
                className="btn-primary flex items-center"
              >
                Lanjutkan
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {/* Step: Customize */}
        {step === "customize" && selectedTemplate && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Customize Ebook
              </h2>
              <p className="text-gray-600">
                Tambahkan personalisasi untuk &quot;{selectedTemplate.title}&quot;
              </p>
            </div>

            <CustomizationForm
              customization={customization}
              onChange={setCustomization}
            />

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep("select")}
                className="btn-outline flex items-center"
              >
                <ArrowLeft className="mr-2 h-5 w-5" />
                Kembali
              </button>
              <button
                onClick={handleNextFromCustomize}
                className="btn-primary flex items-center"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Generate dengan AI
              </button>
            </div>
          </div>
        )}

        {/* Step: Generate */}
        {step === "generate" && selectedTemplate && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Generating Ebook Content
              </h2>
              <p className="text-gray-600">
                AI sedang menulis konten untuk &quot;{selectedTemplate.title}&quot;
              </p>
            </div>

            <GenerationProgress
              chapters={selectedTemplate.chapters}
              generatedChapters={generatedChapters}
              currentChapter={currentChapter}
              isGenerating={isGenerating}
            />

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
                <button
                  onClick={generateAllChapters}
                  className="mt-2 text-sm text-red-700 font-medium hover:text-red-800"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step: Lead Gate */}
        {step === "leadgate" && selectedTemplate && (
          <div className="max-w-md mx-auto">
            <LeadGateForm
              templateId={selectedTemplate.id}
              onSubmit={handleLeadSubmit}
              onSkip={handleSkipLeadGate}
              isLoading={isDownloading}
            />
          </div>
        )}

        {/* Step: Preview */}
        {step === "preview" && selectedTemplate && generatedChapters.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Preview & Download
                </h2>
                <p className="text-gray-600">
                  Review ebook Anda dan download dalam format PDF
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <PDFDownloadButton
                  template={selectedTemplate}
                  chapters={generatedChapters}
                  customization={customization}
                  className="btn-primary flex items-center"
                />
                <button
                  onClick={handleReset}
                  className="btn-outline flex items-center"
                >
                  <RefreshCw className="mr-2 h-5 w-5" />
                  Buat Baru
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden" style={{ height: "80vh" }}>
              <PDFViewerWrapper
                template={selectedTemplate}
                chapters={generatedChapters}
                customization={customization}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Creativism. Internal Tool for Lead Magnet Generation.
          </p>
        </div>
      </footer>
    </div>
  );
}
