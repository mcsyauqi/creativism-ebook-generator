"use client";

import { useState } from "react";
import { LeadData } from "@/types/ebook";
import { Mail, User, Building2, Lock, Download } from "lucide-react";

interface LeadGateFormProps {
  templateId: string;
  onSubmit: (data: LeadData) => void;
  onSkip: () => void;
  isLoading?: boolean;
}

export default function LeadGateForm({
  templateId,
  onSubmit,
  onSkip,
  isLoading,
}: LeadGateFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    company: "",
  });
  const [errors, setErrors] = useState<{ email?: string }>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setErrors({ email: "Please enter a valid email address" });
      return;
    }

    setErrors({});
    onSubmit({
      ...formData,
      templateId,
      downloadedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="card max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
          <Download className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Download Your Ebook
        </h3>
        <p className="text-sm text-gray-500">
          Enter your details to receive the ebook
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label flex items-center">
            <Mail className="h-4 w-4 mr-2 text-primary" />
            Email Address *
          </label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            className={`input-field ${errors.email ? "border-red-500" : ""}`}
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="label flex items-center">
            <User className="h-4 w-4 mr-2 text-primary" />
            Full Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div>
          <label className="label flex items-center">
            <Building2 className="h-4 w-4 mr-2 text-primary" />
            Company
          </label>
          <input
            type="text"
            placeholder="Your Company"
            className="input-field"
            value={formData.company}
            onChange={(e) =>
              setFormData({ ...formData, company: e.target.value })
            }
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            <>
              <Download className="h-5 w-5 mr-2" />
              Download Ebook
            </>
          )}
        </button>
      </form>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <button
          onClick={onSkip}
          className="w-full text-sm text-gray-500 hover:text-gray-700 flex items-center justify-center"
        >
          <Lock className="h-4 w-4 mr-1" />
          Skip (Internal Use Only)
        </button>
      </div>

      <p className="text-xs text-gray-400 text-center mt-4">
        Your data is secure and will not be shared with third parties.
      </p>
    </div>
  );
}
