"use client";

import dynamic from "next/dynamic";
import { EbookTemplate, ChapterContent, CustomizationOptions } from "@/types/ebook";

// Dynamically import PDFViewer with no SSR
const PDFViewerComponent = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false, loading: () => <PDFLoadingState /> }
);

// Dynamically import PDFDownloadLink with no SSR
const PDFDownloadLinkComponent = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false, loading: () => <DownloadLoadingState /> }
);

// Dynamically import the Document component
const EbookDocumentComponent = dynamic(
  () => import("./EbookDocument"),
  { ssr: false }
);

function PDFLoadingState() {
  return (
    <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600">Loading PDF Preview...</p>
      </div>
    </div>
  );
}

function DownloadLoadingState() {
  return (
    <button className="btn-primary opacity-50 cursor-not-allowed">
      Preparing Download...
    </button>
  );
}

interface PDFViewerWrapperProps {
  template: EbookTemplate;
  chapters: ChapterContent[];
  customization: CustomizationOptions;
}

export function PDFViewerWrapper({
  template,
  chapters,
  customization,
}: PDFViewerWrapperProps) {
  return (
    <PDFViewerComponent
      style={{ width: "100%", height: "100%", border: "none", borderRadius: "8px" }}
    >
      <EbookDocumentComponent
        template={template}
        chapters={chapters}
        customization={customization}
      />
    </PDFViewerComponent>
  );
}

interface PDFDownloadButtonProps {
  template: EbookTemplate;
  chapters: ChapterContent[];
  customization: CustomizationOptions;
  className?: string;
}

export function PDFDownloadButton({
  template,
  chapters,
  customization,
  className = "",
}: PDFDownloadButtonProps) {
  const fileName = `${template.id}-creativism.pdf`;

  return (
    <PDFDownloadLinkComponent
      document={
        <EbookDocumentComponent
          template={template}
          chapters={chapters}
          customization={customization}
        />
      }
      fileName={fileName}
      className={className}
    >
      {({ loading }) =>
        loading ? "Generating PDF..." : "Download PDF"
      }
    </PDFDownloadLinkComponent>
  );
}
