"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import { EbookTemplate, ChapterContent, CustomizationOptions } from "@/types/ebook";

// Register Helvetica font (built-in)
Font.register({
  family: "Helvetica",
  fonts: [
    { src: "Helvetica" },
    { src: "Helvetica-Bold", fontWeight: "bold" },
  ],
});

const colors = {
  primary: "#2982BA",
  secondary: "#FFAD00",
  dark: "#1e293b",
  gray: "#64748b",
  lightGray: "#f1f5f9",
  white: "#ffffff",
};

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 11,
    color: colors.dark,
    backgroundColor: colors.white,
    padding: 50,
  },
  // Cover Page
  coverPage: {
    fontFamily: "Helvetica",
    backgroundColor: colors.primary,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  coverContainer: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 60,
  },
  coverBadge: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 30,
  },
  coverBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "bold",
  },
  coverTitle: {
    color: colors.white,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 1.3,
  },
  coverSubtitle: {
    color: colors.white,
    fontSize: 14,
    textAlign: "center",
    opacity: 0.9,
    marginBottom: 40,
    maxWidth: 400,
    lineHeight: 1.5,
  },
  coverDivider: {
    width: 80,
    height: 3,
    backgroundColor: colors.secondary,
    marginBottom: 40,
  },
  coverBrand: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    opacity: 0.9,
  },
  coverYear: {
    color: colors.white,
    fontSize: 12,
    marginTop: 10,
    opacity: 0.7,
  },

  // TOC Page
  tocPage: {
    fontFamily: "Helvetica",
    padding: 50,
  },
  tocHeader: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
  },
  tocSubheader: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 40,
  },
  tocItem: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  tocNumber: {
    width: 30,
    height: 30,
    backgroundColor: colors.primary,
    borderRadius: 15,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  tocNumberText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "bold",
  },
  tocTitle: {
    flex: 1,
    fontSize: 12,
    color: colors.dark,
  },
  tocPage_: {
    fontSize: 12,
    color: colors.gray,
  },

  // Chapter Page
  chapterPage: {
    fontFamily: "Helvetica",
    padding: 50,
  },
  chapterHeader: {
    marginBottom: 30,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingBottom: 20,
  },
  chapterNumber: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: "bold",
    marginBottom: 5,
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    lineHeight: 1.3,
  },
  chapterContent: {
    fontSize: 11,
    lineHeight: 1.8,
    color: colors.dark,
    textAlign: "justify",
  },
  paragraph: {
    marginBottom: 15,
  },
  subheading: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 20,
    marginBottom: 10,
  },
  bulletPoint: {
    flexDirection: "row",
    marginBottom: 8,
    paddingLeft: 10,
  },
  bullet: {
    width: 6,
    height: 6,
    backgroundColor: colors.secondary,
    borderRadius: 3,
    marginRight: 10,
    marginTop: 5,
  },
  bulletText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 1.6,
    color: colors.dark,
  },

  // Key Takeaways Box
  takeawaysBox: {
    backgroundColor: colors.lightGray,
    borderRadius: 8,
    padding: 20,
    marginTop: 30,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  takeawaysTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 15,
  },
  takeawayItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  takeawayIcon: {
    width: 16,
    height: 16,
    backgroundColor: colors.secondary,
    borderRadius: 8,
    marginRight: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  takeawayIconText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: "bold",
  },
  takeawayText: {
    flex: 1,
    fontSize: 10,
    color: colors.dark,
    lineHeight: 1.5,
  },

  // CTA Page
  ctaPage: {
    fontFamily: "Helvetica",
    padding: 50,
    backgroundColor: colors.primary,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  ctaTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.white,
    textAlign: "center",
    marginBottom: 20,
  },
  ctaText: {
    fontSize: 14,
    color: colors.white,
    textAlign: "center",
    opacity: 0.9,
    marginBottom: 40,
    maxWidth: 400,
    lineHeight: 1.6,
  },
  ctaButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
  },
  ctaButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "bold",
  },
  ctaUrl: {
    color: colors.white,
    fontSize: 12,
    marginTop: 20,
    opacity: 0.8,
  },

  // About Page
  aboutPage: {
    fontFamily: "Helvetica",
    padding: 50,
  },
  aboutTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 20,
  },
  aboutText: {
    fontSize: 11,
    lineHeight: 1.8,
    color: colors.dark,
    marginBottom: 15,
    textAlign: "justify",
  },
  contactSection: {
    marginTop: 40,
    paddingTop: 30,
    borderTopWidth: 2,
    borderTopColor: colors.lightGray,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 15,
  },
  contactItem: {
    fontSize: 11,
    color: colors.gray,
    marginBottom: 8,
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 30,
    left: 50,
    right: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    paddingTop: 15,
  },
  footerText: {
    fontSize: 9,
    color: colors.gray,
  },
  pageNumber: {
    fontSize: 9,
    color: colors.gray,
  },
});

interface EbookDocumentProps {
  template: EbookTemplate;
  chapters: ChapterContent[];
  customization: CustomizationOptions;
}

// Parse markdown content to PDF elements
function parseMarkdownContent(content: string) {
  const lines = content.split("\n");
  const elements: JSX.Element[] = [];
  let currentParagraph = "";
  let key = 0;

  const flushParagraph = () => {
    if (currentParagraph.trim()) {
      elements.push(
        <Text key={key++} style={styles.paragraph}>
          {currentParagraph.trim()}
        </Text>
      );
      currentParagraph = "";
    }
  };

  lines.forEach((line) => {
    const trimmedLine = line.trim();

    // Subheading (##)
    if (trimmedLine.startsWith("## ")) {
      flushParagraph();
      elements.push(
        <Text key={key++} style={styles.subheading}>
          {trimmedLine.replace("## ", "")}
        </Text>
      );
    }
    // Bullet point
    else if (trimmedLine.startsWith("- ") || trimmedLine.startsWith("* ")) {
      flushParagraph();
      const bulletText = trimmedLine.replace(/^[-*] /, "").replace(/\*\*/g, "");
      elements.push(
        <View key={key++} style={styles.bulletPoint}>
          <View style={styles.bullet} />
          <Text style={styles.bulletText}>{bulletText}</Text>
        </View>
      );
    }
    // Numbered list
    else if (/^\d+\. /.test(trimmedLine)) {
      flushParagraph();
      const bulletText = trimmedLine.replace(/^\d+\. /, "").replace(/\*\*/g, "");
      elements.push(
        <View key={key++} style={styles.bulletPoint}>
          <View style={styles.bullet} />
          <Text style={styles.bulletText}>{bulletText}</Text>
        </View>
      );
    }
    // Empty line
    else if (trimmedLine === "") {
      flushParagraph();
    }
    // Regular text
    else {
      const cleanedLine = trimmedLine.replace(/\*\*/g, "");
      currentParagraph += (currentParagraph ? " " : "") + cleanedLine;
    }
  });

  flushParagraph();
  return elements;
}

export default function EbookDocument({
  template,
  chapters,
  customization,
}: EbookDocumentProps) {
  const currentYear = new Date().getFullYear();

  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.coverPage}>
        <View style={styles.coverContainer}>
          <View style={styles.coverBadge}>
            <Text style={styles.coverBadgeText}>{template.category}</Text>
          </View>
          <Text style={styles.coverTitle}>{template.title}</Text>
          <Text style={styles.coverSubtitle}>{template.subtitle}</Text>
          <View style={styles.coverDivider} />
          <Text style={styles.coverBrand}>CREATIVISM</Text>
          <Text style={styles.coverYear}>{currentYear}</Text>
        </View>
      </Page>

      {/* Table of Contents */}
      <Page size="A4" style={styles.tocPage}>
        <Text style={styles.tocHeader}>Daftar Isi</Text>
        <Text style={styles.tocSubheader}>
          Panduan lengkap dengan {template.chapters.length} chapter
        </Text>
        {template.chapters.map((chapter, index) => (
          <View key={chapter.id} style={styles.tocItem}>
            <View style={styles.tocNumber}>
              <Text style={styles.tocNumberText}>{chapter.id}</Text>
            </View>
            <Text style={styles.tocTitle}>{chapter.title}</Text>
            <Text style={styles.tocPage_}>{index + 3}</Text>
          </View>
        ))}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{template.title}</Text>
          <Text style={styles.pageNumber}>2</Text>
        </View>
      </Page>

      {/* Chapter Pages */}
      {chapters.map((chapter, index) => (
        <Page key={chapter.chapterId} size="A4" style={styles.chapterPage}>
          <View style={styles.chapterHeader}>
            <Text style={styles.chapterNumber}>CHAPTER {chapter.chapterId}</Text>
            <Text style={styles.chapterTitle}>{chapter.title}</Text>
          </View>

          <View style={styles.chapterContent}>
            {parseMarkdownContent(chapter.content)}
          </View>

          {chapter.keyTakeaways && chapter.keyTakeaways.length > 0 && (
            <View style={styles.takeawaysBox}>
              <Text style={styles.takeawaysTitle}>Key Takeaways</Text>
              {chapter.keyTakeaways.map((takeaway, i) => (
                <View key={i} style={styles.takeawayItem}>
                  <View style={styles.takeawayIcon}>
                    <Text style={styles.takeawayIconText}>✓</Text>
                  </View>
                  <Text style={styles.takeawayText}>{takeaway}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.footer}>
            <Text style={styles.footerText}>{template.title}</Text>
            <Text style={styles.pageNumber}>{index + 3}</Text>
          </View>
        </Page>
      ))}

      {/* CTA Page */}
      <Page size="A4" style={styles.ctaPage}>
        <Text style={styles.ctaTitle}>
          {customization.ctaText || "Siap Meningkatkan Bisnis Anda?"}
        </Text>
        <Text style={styles.ctaText}>
          Dapatkan konsultasi gratis dengan tim expert kami dan temukan strategi
          digital marketing yang tepat untuk bisnis Anda.
        </Text>
        <View style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Hubungi Kami Sekarang</Text>
        </View>
        {customization.ctaUrl && (
          <Text style={styles.ctaUrl}>{customization.ctaUrl}</Text>
        )}
      </Page>

      {/* About Page */}
      <Page size="A4" style={styles.aboutPage}>
        <Text style={styles.aboutTitle}>Tentang Creativism</Text>
        <Text style={styles.aboutText}>
          Creativism adalah digital marketing agency yang berfokus pada membantu
          UMKM dan bisnis berkembang melalui strategi digital marketing yang
          terukur dan efektif.
        </Text>
        <Text style={styles.aboutText}>
          Dengan pengalaman lebih dari 5 tahun di industri digital marketing,
          kami telah membantu ratusan bisnis meningkatkan presence online mereka,
          meningkatkan traffic, dan mengkonversi leads menjadi pelanggan loyal.
        </Text>
        <Text style={styles.aboutText}>
          Tim kami terdiri dari para ahli di bidang SEO, Social Media Marketing,
          Content Marketing, Paid Advertising, dan Web Development yang siap
          membantu bisnis Anda mencapai potensi maksimalnya.
        </Text>

        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Hubungi Kami</Text>
          <Text style={styles.contactItem}>Website: www.creativism.id</Text>
          <Text style={styles.contactItem}>Email: hello@creativism.id</Text>
          <Text style={styles.contactItem}>Instagram: @creativism.id</Text>
          <Text style={styles.contactItem}>WhatsApp: +62 812-3456-7890</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © {currentYear} Creativism. All rights reserved.
          </Text>
          <Text style={styles.pageNumber}>{chapters.length + 4}</Text>
        </View>
      </Page>
    </Document>
  );
}
