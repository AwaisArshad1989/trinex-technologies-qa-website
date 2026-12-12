"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactValues } from "@/lib/validation/contact";

const fieldClass =
  "mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      businessEmail: "",
      company: "",
      budget: "Not sure",
      timeline: "Not sure",
      consent: false as unknown as true,
      website: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setStatus("loading");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setServerError(data.message ?? "The enquiry could not be sent. Please try again.");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setServerError("The enquiry could not be sent. Please check your connection and try again.");
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-800">
          Full name <span aria-hidden="true">*</span>
          <input className={fieldClass} type="text" autoComplete="name" {...register("fullName")} aria-invalid={Boolean(errors.fullName)} />
          {errors.fullName && <span className="mt-2 block text-xs font-normal text-red-700" role="alert">{errors.fullName.message}</span>}
        </label>
        <label className="text-sm font-semibold text-slate-800">
          Business email <span aria-hidden="true">*</span>
          <input className={fieldClass} type="email" autoComplete="email" {...register("businessEmail")} aria-invalid={Boolean(errors.businessEmail)} />
          {errors.businessEmail && <span className="mt-2 block text-xs font-normal text-red-700" role="alert">{errors.businessEmail.message}</span>}
        </label>
      </div>

      <label className="text-sm font-semibold text-slate-800">
        Company
        <input className={fieldClass} type="text" autoComplete="organization" {...register("company")} />
        {errors.company && <span className="mt-2 block text-xs font-normal text-red-700" role="alert">{errors.company.message}</span>}
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-800">
          Service required <span aria-hidden="true">*</span>
          <select className={fieldClass} {...register("service")} aria-invalid={Boolean(errors.service)}>
            <option value="">Select a service</option>
            <option>QA Strategy</option>
            <option>Web Automation</option>
            <option>Mobile Testing</option>
            <option>API Testing</option>
            <option>Performance Testing</option>
            <option>AI-Assisted QA</option>
            <option>Other</option>
          </select>
          {errors.service && <span className="mt-2 block text-xs font-normal text-red-700" role="alert">{errors.service.message}</span>}
        </label>
        <label className="text-sm font-semibold text-slate-800">
          Budget range
          <select className={fieldClass} {...register("budget")}>
            <option>Not sure</option>
            <option>Under $1,000</option>
            <option>$1,000-$5,000</option>
            <option>$5,000-$15,000</option>
            <option>$15,000+</option>
            <option>Prefer not to say</option>
          </select>
        </label>
      </div>

      <label className="text-sm font-semibold text-slate-800">
        Project description <span aria-hidden="true">*</span>
        <textarea className={`${fieldClass} min-h-36 resize-y`} maxLength={3000} {...register("description")} aria-invalid={Boolean(errors.description)} />
        {errors.description && <span className="mt-2 block text-xs font-normal text-red-700" role="alert">{errors.description.message}</span>}
      </label>

      <label className="text-sm font-semibold text-slate-800">
        Preferred timeline
        <select className={fieldClass} {...register("timeline")}>
          <option>Not sure</option>
          <option>As soon as possible</option>
          <option>Within 1 month</option>
          <option>1-3 months</option>
          <option>3-6 months</option>
          <option>6+ months</option>
        </select>
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
        <input className="mt-1 h-4 w-4" type="checkbox" {...register("consent")} aria-invalid={Boolean(errors.consent)} />
        <span>I agree to be contacted about this project enquiry. <span aria-hidden="true">*</span></span>
      </label>
      {errors.consent && <p className="-mt-3 text-xs text-red-700" role="alert">{errors.consent.message}</p>}

      {status === "success" && (
        <p className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          Thank you. Your enquiry has been submitted successfully.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex h-12 items-center justify-center rounded-md bg-cyan-700 px-6 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Submit Project Enquiry"}
      </button>
    </form>
  );
}
