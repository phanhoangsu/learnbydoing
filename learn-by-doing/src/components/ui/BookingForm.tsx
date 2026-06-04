"use client";

import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";
import { Button } from "./Button";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  currentStatus: string;
  skillNeed: string;
  message: string;
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  currentStatus: "",
  skillNeed: "",
  message: "",
};

export function BookingForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit registration");
      }

      setIsSuccess(true);
      setFormData(initialFormData);

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Thank You for Registering!
        </h3>
        <p className="text-gray-300 mb-6">
          Our team will contact you soon to discuss your training needs and next
          steps.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline">
          Submit Another Registration
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
    >
      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-white text-sm font-semibold mb-2"
          >
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-white text-sm font-semibold mb-2"
          >
            Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
            placeholder="your.email@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-white text-sm font-semibold mb-2"
          >
            Phone Number <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
            placeholder="0962713569"
          />
        </div>

        <div>
          <label
            htmlFor="currentStatus"
            className="block text-white text-sm font-semibold mb-2"
          >
            Current Status <span className="text-red-400">*</span>
          </label>
          <select
            id="currentStatus"
            name="currentStatus"
            value={formData.currentStatus}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
          >
            <option value="" disabled>
              Select status
            </option>
            <option value="Student">Student</option>
            <option value="Graduate">Recent Graduate</option>
            <option value="Working">Currently Working</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label
          htmlFor="skillNeed"
          className="block text-white text-sm font-semibold mb-2"
        >
          What Skills Do You Want to Improve?{" "}
          <span className="text-red-400">*</span>
        </label>
        <select
          id="skillNeed"
          name="skillNeed"
          value={formData.skillNeed}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
        >
          <option value="" disabled>
            Select skill area
          </option>
          <option value="CV">CV Writing & Optimization</option>
          <option value="Interview">Interview Preparation</option>
          <option value="Communication">Communication Skills</option>
          <option value="Teamwork">Teamwork & Collaboration</option>
          <option value="Career Path">Career Path Planning</option>
          <option value="All">All of the Above</option>
        </select>
      </div>

      <div className="mb-6">
        <label
          htmlFor="message"
          className="block text-white text-sm font-semibold mb-2"
        >
          Additional Message (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
          placeholder="Tell us more about your goals or any specific questions you have..."
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full"
        size="lg"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Registration"
        )}
      </Button>

      <p className="text-xs text-gray-500 text-center mt-4">
        By submitting, you agree to be contacted by our team regarding your
        training and career development.
      </p>
    </form>
  );
}
