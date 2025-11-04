"use client";

import { useState } from "react";

interface VendorFormProps {
  onSubmit: (vendor: any) => void;
}

export default function VendorForm({ onSubmit }: VendorFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    firstName: "",
    email: "",
    phone: "",
    company: "",
    resources: "",
    minBudget: "",
    maxBudget: "",
    cvFile: null as File | null,
    rateCard: null as File | null,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.resources.trim()) {
      newErrors.resources = "Resource list is required";
    }

    if (!formData.minBudget) {
      newErrors.minBudget = "Minimum budget is required";
    } else if (parseFloat(formData.minBudget) < 0) {
      newErrors.minBudget = "Budget must be positive";
    }

    if (!formData.maxBudget) {
      newErrors.maxBudget = "Maximum budget is required";
    } else if (parseFloat(formData.maxBudget) < 0) {
      newErrors.maxBudget = "Budget must be positive";
    }

    if (
      formData.minBudget &&
      formData.maxBudget &&
      parseFloat(formData.minBudget) > parseFloat(formData.maxBudget)
    ) {
      newErrors.maxBudget = "Maximum budget must be greater than minimum";
    }

    if (!formData.rateCard) {
      newErrors.rateCard = "Rate card is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        ...formData,
        cvFileName: formData.cvFile?.name || null,
        rateCardFileName: formData.rateCard?.name || null,
        submittedAt: new Date().toISOString(),
      });

      // Reset form
      setFormData({
        fullName: "",
        firstName: "",
        email: "",
        phone: "",
        company: "",
        resources: "",
        minBudget: "",
        maxBudget: "",
        cvFile: null,
        rateCard: null,
      });
      setErrors({});
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.firstName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="John"
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="company"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Company Name
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Acme Inc."
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="resources"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Resource List <span className="text-red-500">*</span>
          </label>
          <textarea
            id="resources"
            name="resources"
            value={formData.resources}
            onChange={handleInputChange}
            rows={4}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
              errors.resources ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="List your available resources, services, or products..."
          />
          {errors.resources && (
            <p className="mt-1 text-sm text-red-500">{errors.resources}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="minBudget"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Minimum Budget (USD) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="minBudget"
              name="minBudget"
              value={formData.minBudget}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.minBudget ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="1000"
            />
            {errors.minBudget && (
              <p className="mt-1 text-sm text-red-500">{errors.minBudget}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="maxBudget"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Maximum Budget (USD) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="maxBudget"
              name="maxBudget"
              value={formData.maxBudget}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.maxBudget ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="10000"
            />
            {errors.maxBudget && (
              <p className="mt-1 text-sm text-red-500">{errors.maxBudget}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="cvFile"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Upload CV (Optional)
            </label>
            <input
              type="file"
              id="cvFile"
              name="cvFile"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <p className="mt-1 text-xs text-gray-500">
              PDF, DOC, or DOCX (Max 5MB)
            </p>
          </div>

          <div>
            <label
              htmlFor="rateCard"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Rate Card <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              id="rateCard"
              name="rateCard"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.xlsx,.xls"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 ${
                errors.rateCard ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.rateCard && (
              <p className="mt-1 text-sm text-red-500">{errors.rateCard}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              PDF, DOC, DOCX, XLS, or XLSX (Max 5MB)
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            Submit Resources
          </button>
        </div>
      </form>
    </div>
  );
}
