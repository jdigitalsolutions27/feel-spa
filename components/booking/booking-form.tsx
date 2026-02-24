"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteContent } from "@/data/siteContent";

type BookingState = {
  fullName: string;
  contactNumber: string;
  preferredDate: string;
  preferredTime: string;
  service: string;
  branch: string;
  notes: string;
};

const initialState: BookingState = {
  fullName: "",
  contactNumber: "",
  preferredDate: "",
  preferredTime: "",
  service: "",
  branch: "",
  notes: "",
};

export function BookingForm() {
  const [formState, setFormState] = useState<BookingState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState(initialState);
  };

  const updateField = (key: keyof BookingState, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="card space-y-4 bg-[#fffdfb] p-6 md:p-8">
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-semibold text-[#4f4642]">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={formState.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            required
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label htmlFor="contactNumber" className="mb-1 block text-sm font-semibold text-[#4f4642]">
            Contact Number
          </label>
          <input
            id="contactNumber"
            type="tel"
            value={formState.contactNumber}
            onChange={(event) => updateField("contactNumber", event.target.value)}
            required
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
            placeholder="09XXXXXXXXX"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="preferredDate" className="mb-1 block text-sm font-semibold text-[#4f4642]">
              Preferred Date
            </label>
            <input
              id="preferredDate"
              type="date"
              value={formState.preferredDate}
              onChange={(event) => updateField("preferredDate", event.target.value)}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
            />
          </div>

          <div>
            <label htmlFor="preferredTime" className="mb-1 block text-sm font-semibold text-[#4f4642]">
              Preferred Time
            </label>
            <input
              id="preferredTime"
              type="time"
              value={formState.preferredTime}
              onChange={(event) => updateField("preferredTime", event.target.value)}
              required
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
            />
          </div>
        </div>

        <div>
          <label htmlFor="service" className="mb-1 block text-sm font-semibold text-[#4f4642]">
            Service
          </label>
          <select
            id="service"
            value={formState.service}
            onChange={(event) => updateField("service", event.target.value)}
            required
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
          >
            <option value="">Select a service</option>
            {siteContent.bookingPage.serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="branch" className="mb-1 block text-sm font-semibold text-[#4f4642]">
            Branch / Location (Optional)
          </label>
          <select
            id="branch"
            value={formState.branch}
            onChange={(event) => updateField("branch", event.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
          >
            <option value="">Select location</option>
            {siteContent.bookingPage.branchOptions.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="notes" className="mb-1 block text-sm font-semibold text-[#4f4642]">
            Notes
          </label>
          <textarea
            id="notes"
            value={formState.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            className="h-28 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand"
            placeholder="Any pain points or therapist preference?"
          />
        </div>

        <button type="submit" className="btn-primary w-full">
          {siteContent.bookingPage.submitLabel}
        </button>
      </form>

      <div className="mt-5 card bg-white p-5">
        <p className="text-sm font-semibold text-[#4b413d]">Need a faster response?</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-secondary text-xs">
            Messenger
          </Link>
          <Link href={siteContent.business.phoneLink} className="btn-secondary text-xs">
            Call
          </Link>
          <Link href={siteContent.business.smsLink} className="btn-secondary text-xs">
            SMS
          </Link>
        </div>
      </div>

      {submitted ? (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/50 p-4">
          <div className="card w-full max-w-lg bg-[#fffaf7] p-6 md:p-7">
            <h3 className="text-3xl text-foreground">{siteContent.bookingPage.successTitle}</h3>
            <p className="mt-3 text-sm text-[#5b524e]">{siteContent.bookingPage.successBody}</p>
            <p className="mt-2 text-sm font-semibold text-brand">
              We will confirm via Messenger or SMS within {siteContent.bookingPage.confirmationTime}.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={siteContent.business.messengerLink} target="_blank" rel="noreferrer" className="btn-primary">
                Open Messenger
              </Link>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary">
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
