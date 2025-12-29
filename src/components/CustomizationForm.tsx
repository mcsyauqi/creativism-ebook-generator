"use client";

import { CustomizationOptions } from "@/types/ebook";
import { Building2, Factory, Link2, MessageSquare } from "lucide-react";

interface CustomizationFormProps {
  customization: CustomizationOptions;
  onChange: (customization: CustomizationOptions) => void;
}

export default function CustomizationForm({
  customization,
  onChange,
}: CustomizationFormProps) {
  const handleChange = (field: keyof CustomizationOptions, value: string) => {
    onChange({ ...customization, [field]: value });
  };

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-gray-900 mb-2">
        Customize Your Ebook
      </h3>
      <p className="text-sm text-gray-500 mb-6">
        Optional: Add personalization to make the ebook more relevant
      </p>

      <div className="space-y-5">
        <div>
          <label className="label flex items-center">
            <Building2 className="h-4 w-4 mr-2 text-primary" />
            Company Name to Feature
          </label>
          <input
            type="text"
            placeholder="e.g., Creativism Digital"
            className="input-field"
            value={customization.companyName || ""}
            onChange={(e) => handleChange("companyName", e.target.value)}
          />
          <p className="text-xs text-gray-400 mt-1">
            The company will be mentioned in examples and case studies
          </p>
        </div>

        <div>
          <label className="label flex items-center">
            <Factory className="h-4 w-4 mr-2 text-primary" />
            Industry Examples
          </label>
          <input
            type="text"
            placeholder="e.g., Fashion, F&B, Technology"
            className="input-field"
            value={customization.industryExamples || ""}
            onChange={(e) => handleChange("industryExamples", e.target.value)}
          />
          <p className="text-xs text-gray-400 mt-1">
            Examples will be tailored to this industry
          </p>
        </div>

        <div>
          <label className="label flex items-center">
            <MessageSquare className="h-4 w-4 mr-2 text-primary" />
            CTA Text
          </label>
          <input
            type="text"
            placeholder="e.g., Konsultasi Gratis Sekarang!"
            className="input-field"
            value={customization.ctaText || ""}
            onChange={(e) => handleChange("ctaText", e.target.value)}
          />
        </div>

        <div>
          <label className="label flex items-center">
            <Link2 className="h-4 w-4 mr-2 text-primary" />
            CTA URL
          </label>
          <input
            type="url"
            placeholder="e.g., https://creativism.id/contact"
            className="input-field"
            value={customization.ctaUrl || ""}
            onChange={(e) => handleChange("ctaUrl", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
