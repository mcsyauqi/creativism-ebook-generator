export interface Chapter {
  id: number;
  title: string;
  content?: string;
}

export interface EbookTemplate {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage?: string;
  chapters: Chapter[];
  category: string;
}

export interface CustomizationOptions {
  companyName?: string;
  industryExamples?: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface GeneratedEbook {
  template: EbookTemplate;
  customization: CustomizationOptions;
  generatedContent: ChapterContent[];
}

export interface ChapterContent {
  chapterId: number;
  title: string;
  content: string;
  keyTakeaways: string[];
}

export interface LeadData {
  email: string;
  name?: string;
  company?: string;
  templateId: string;
  downloadedAt: string;
}
