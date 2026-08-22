"use client";

import { useState } from "react";
import Link from "next/link";

export default function VerificationPage() {
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf8] px-6">
        <div className="w-full max-w-md text-center">
          <Link href="/" className="mb-10 inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div className="text-left">
              <p className="font-bold text-gray-900">Campus Ride</p>
              <p className="text-xs text-gray-500">Share your journey</p>
            </div>
          </Link>

          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-green-900/5">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-4xl">
              ⏳
            </div>

            <h1 className="mt-6 text-2xl font-bold text-gray-900">
              Verification Under Review
            </h1>

            <p className="mt-3 leading-7 text-gray-500">
              Your student ID has been submitted successfully. Our admin will
              review your details and approve your account.
            </p>

            <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-left">
              <p className="text-sm font-semibold text-amber-800">
                Current Status
              </p>

              <p className="mt-1 text-sm text-amber-700">
                🟡 Pending verification
              </p>
            </div>

            <Link
              href="/"
              className="mt-6 block w-full rounded-xl bg-[#16834b] py-3.5 font-semibold text-white transition hover:bg-[#116b3d]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7faf8]">
      <div className="mx-auto max-w-3xl px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div>
              <p className="font-bold text-gray-900">Campus Ride</p>
              <p className="text-xs text-gray-500">Share your journey</p>
            </div>
          </Link>

          <span className="hidden rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-[#16834b] sm:block">
            Step 2 of 2
          </span>
        </div>

        {/* Progress */}
        <div className="mt-10">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#16834b]">
              Account Created
            </span>

            <span className="font-semibold text-[#16834b]">
              Verify Identity
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
            <div className="h-full w-full rounded-full bg-[#16834b]" />
          </div>
        </div>

        {/* Main Card */}
        <div className="mt-10 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-green-900/5 sm:p-10">

          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-3xl">
              🎓
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-gray-900">
              Verify your student identity
            </h1>

            <p className="mx-auto mt-3 max-w-xl leading-7 text-gray-500">
              Campus Ride is built for verified students. Upload your college
              ID so we can keep the community safe and trusted.
            </p>
          </div>

          <form
            className="mt-10 space-y-6"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            {/* College */}
            <div>
              <label
                htmlFor="college"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                College / University
              </label>

              <input
                id="college"
                type="text"
                placeholder="Enter your college name"
                required
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
              />
            </div>

            {/* Student ID */}
            <div>
              <label
                htmlFor="studentId"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Student ID
              </label>

              <input
                id="studentId"
                type="text"
                placeholder="e.g. CS2026001"
                required
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
              />
            </div>

            {/* Upload */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Student ID Card
              </label>

              <label
                htmlFor="student-card"
                className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 px-6 py-10 text-center transition hover:border-[#16834b] hover:bg-green-50/50"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                  📄
                </div>

                <p className="mt-4 font-semibold text-gray-800">
                  {fileName || "Upload your student ID"}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  PNG, JPG or PDF · Maximum 5MB
                </p>

                <span className="mt-5 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm group-hover:border-green-200">
                  Choose File
                </span>

                <input
                  id="student-card"
                  type="file"
                  accept="image/png,image/jpeg,application/pdf"
                  className="hidden"
                  required
                  onChange={(event) => {
                    const file = event.target.files?.[0];

                    if (file) {
                      setFileName(file.name);
                    }
                  }}
                />
              </label>
            </div>

            {/* Privacy */}
            <div className="flex gap-3 rounded-2xl bg-green-50 p-4">
              <div className="mt-0.5 text-lg">🔒</div>

              <div>
                <p className="text-sm font-semibold text-green-900">
                  Your information is protected
                </p>

                <p className="mt-1 text-xs leading-5 text-green-800/70">
                  Your student ID is only used for verification and will not be
                  publicly displayed on your profile.
                </p>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#16834b] py-4 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#116b3d] hover:shadow-xl"
            >
              Submit for Verification →
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          You can continue once your student identity has been verified.
        </p>
      </div>
    </main>
  );
}