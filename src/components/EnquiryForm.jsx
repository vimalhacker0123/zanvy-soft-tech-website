import React, { useRef, useState } from "react";
import { Send, Upload, FileText, X, Loader2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Step 1-la deploy panna Apps Script Web App URL-ai inge paste pannunga
const GOOGLE_SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwqYMRy8BIFquGvst9MbXq3Kkin1EEX6pF-eu-UskgfW5rInS6IoTV_Pmx1AWlEr2yb/exec";

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const INITIAL_FORM = {
  name: "",
  mobile: "",
  email: "",
  course: "Java Full Stack",
  resume: null,
};

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      // "data:...;base64," prefix-ai remove pannum
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}

export default function EnquiryForm({ onSubmitEnquiry }) {
  const { isDark } = useTheme();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(INITIAL_FORM);
  const [fileError, setFileError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setFileError("");

    if (!file) {
      setForm((prev) => ({ ...prev, resume: null }));
      return;
    }

    const allowedMimeTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const hasValidExtension = /\.(pdf|doc|docx)$/i.test(file.name);

    if (!allowedMimeTypes.includes(file.type) && !hasValidExtension) {
      setFileError("Please upload a PDF, DOC, or DOCX file.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setFileError("Resume size must be 5 MB or less.");
      e.target.value = "";
      return;
    }

    setForm((prev) => ({ ...prev, resume: file }));
  };

  const clearResume = () => {
    setFileError("");
    setForm((prev) => ({ ...prev, resume: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (fileError || isSubmitting) return;

    setSubmitError("");
    setIsSubmitting(true);

    try {
      let resumeBase64 = "";
      let resumeName = "";
      let resumeType = "";

      if (form.resume) {
        resumeBase64 = await fileToBase64(form.resume);
        resumeName = form.resume.name;
        resumeType = form.resume.type || "application/octet-stream";
      }

      const payload = {
        name: form.name.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        course: form.course,
        resumeName,
        resumeType,
        resumeBase64,
      };

      // Google Apps Script Web App-ku POST request
      await fetch(GOOGLE_SHEET_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      if (typeof onSubmitEnquiry === "function") {
        onSubmitEnquiry(payload);
      }

      setSubmitted(true);
      setForm(INITIAL_FORM);
      clearResume();
      setTimeout(() => setSubmitted(false), 3500);
    } catch (error) {
      console.error("Failed to submit enquiry:", error);
      setSubmitError("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = isDark
    ? "px-4 py-3 rounded-xl bg-[#070b1e] border border-indigo-500/30 text-white placeholder:text-slate-500 focus:border-cyan-400 outline-none text-sm w-full"
    : "px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 outline-none text-sm w-full";

  return (
    <section id="contact" className="py-20 max-w-4xl mx-auto px-6">
      <div
        className={`p-8 md:p-10 rounded-3xl border shadow-xl ${
          isDark
            ? "bg-gradient-to-br from-[#0e1430] to-[#131b42] border-indigo-500/30"
            : "bg-gradient-to-br from-slate-50 to-indigo-50/70 border-slate-200"
        }`}
      >
        <div className="text-center mb-8">
          <h2 className={`text-3xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            Ready to Start Your IT Career?
          </h2>
          <p className={`mt-2 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Fill the form below for a free career counselling &amp; demo class.
          </p>
        </div>

        {submitted ? (
          <div
            className={`text-center py-6 font-semibold text-lg ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
          >
            Thank you! Our team will call you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <input
              required
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              className={inputClass}
            />

            <input
              required
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={form.mobile}
              onChange={(e) => setForm((prev) => ({ ...prev, mobile: e.target.value }))}
              className={inputClass}
            />

            <input
              type="email"
              name="email"
              placeholder="Email ID (Optional)"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className={inputClass}
            />

            <select
              name="course"
              value={form.course}
              onChange={(e) => setForm((prev) => ({ ...prev, course: e.target.value }))}
              className={inputClass}
            >
              <option>Java Full Stack</option>
              <option>Python Full Stack</option>
              <option>MERN Stack</option>
              <option>Data Science &amp; AI</option>
              <option>AWS &amp; DevOps</option>
              <option>Software Testing (QA)</option>
              <option>Others</option>
            </select>

            <div className="md:col-span-2">
              <label
                htmlFor="enquiry-resume"
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed text-sm cursor-pointer transition ${
                  isDark
                    ? "bg-[#070b1e]/80 border-indigo-500/40 text-slate-300 hover:border-cyan-400"
                    : "bg-white/90 border-slate-300 text-slate-700 hover:border-indigo-500"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {form.resume ? (
                    <FileText className="w-4 h-4 text-cyan-500 shrink-0" />
                  ) : (
                    <Upload className="w-4 h-4 text-indigo-500 shrink-0" />
                  )}
                  <span className="truncate">
                    {form.resume
                      ? `${form.resume.name} (${Math.max(1, Math.round(form.resume.size / 1024))} KB)`
                      : "Upload Resume (Optional — PDF, DOC, DOCX, max 5 MB)"}
                  </span>
                </span>

                {form.resume && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      clearResume();
                    }}
                    aria-label="Remove resume"
                    className="p-1 rounded-md hover:bg-slate-500/20 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </label>

              <input
                ref={fileInputRef}
                id="enquiry-resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="sr-only"
              />

              {fileError && (
                <p className="mt-1.5 text-xs text-rose-500 font-medium">{fileError}</p>
              )}
            </div>

            {submitError && (
              <p className="md:col-span-2 text-sm text-rose-500 font-medium text-center">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="md:col-span-2 mt-2 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 disabled:opacity-60 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}