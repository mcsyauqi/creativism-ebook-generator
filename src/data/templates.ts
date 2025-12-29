import { EbookTemplate } from "@/types/ebook";

export const ebookTemplates: EbookTemplate[] = [
  {
    id: "kesalahan-fatal-umkm",
    title: "10 Kesalahan Fatal Digital Marketing UMKM",
    subtitle: "Panduan Lengkap Menghindari Kesalahan yang Menghambat Pertumbuhan Bisnis Anda",
    description: "Ebook ini membahas kesalahan-kesalahan umum yang sering dilakukan UMKM dalam digital marketing dan cara menghindarinya untuk pertumbuhan bisnis yang lebih optimal.",
    category: "Digital Marketing",
    chapters: [
      { id: 1, title: "Tidak Punya Website" },
      { id: 2, title: "Mengabaikan SEO" },
      { id: 3, title: "Tidak Konsisten di Social Media" },
      { id: 4, title: "Tidak Tracking Analytics" },
      { id: 5, title: "Target Audience Tidak Jelas" },
      { id: 6, title: "Konten Tidak Berkualitas" },
      { id: 7, title: "Tidak Invest di Paid Ads" },
      { id: 8, title: "Mengabaikan Mobile Users" },
      { id: 9, title: "Tidak Punya Funnel" },
      { id: 10, title: "Tidak Hire Expert" },
    ],
  },
  {
    id: "instagram-growth-playbook",
    title: "Instagram Growth Playbook 2026",
    subtitle: "Strategi Lengkap untuk Meningkatkan Followers dan Engagement Instagram Bisnis Anda",
    description: "Panduan komprehensif untuk mengoptimalkan Instagram bisnis Anda dengan strategi terbaru untuk meningkatkan followers, engagement, dan konversi.",
    category: "Social Media",
    chapters: [
      { id: 1, title: "Profile Optimization" },
      { id: 2, title: "Content Strategy" },
      { id: 3, title: "Hashtag Strategy" },
      { id: 4, title: "Engagement Tactics" },
      { id: 5, title: "Reels Strategy" },
      { id: 6, title: "Stories Tips" },
      { id: 7, title: "Collaboration" },
      { id: 8, title: "Analytics & Metrics" },
      { id: 9, title: "Tools & Apps" },
      { id: 10, title: "Action Plan" },
    ],
  },
  {
    id: "seo-basics-pemula",
    title: "SEO Basics untuk Pemula",
    subtitle: "Panduan Langkah demi Langkah untuk Memahami dan Menerapkan SEO",
    description: "Ebook ini dirancang untuk pemula yang ingin memahami dasar-dasar SEO dan bagaimana mengoptimalkan website mereka untuk mesin pencari.",
    category: "SEO",
    chapters: [
      { id: 1, title: "Apa itu SEO" },
      { id: 2, title: "Keyword Research" },
      { id: 3, title: "On-Page SEO" },
      { id: 4, title: "Technical SEO" },
      { id: 5, title: "Content Strategy" },
      { id: 6, title: "Link Building" },
      { id: 7, title: "Local SEO" },
      { id: 8, title: "Analytics" },
      { id: 9, title: "Common Mistakes" },
      { id: 10, title: "Getting Started" },
    ],
  },
];

export function getTemplateById(id: string): EbookTemplate | undefined {
  return ebookTemplates.find((template) => template.id === id);
}
