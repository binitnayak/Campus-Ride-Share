import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#f7faf8]">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Side */}
        <div className="hidden bg-[#123c29] p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl">
              🚗
            </div>

            <div>
              <p className="font-bold">Campus Ride</p>
              <p className="text-xs text-green-200">
                Share your journey
              </p>
            </div>
          </Link>

          <div className="max-w-lg">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-300">
              Join the community
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Make your daily commute easier.
            </h1>

            <p className="mt-6 text-lg leading-8 text-green-50/70">
              Join a trusted community of students sharing rides and making
              campus travel simpler.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-400/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Student-only community</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-400/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Verified student profiles</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-400/20 text-green-300">
                  ✓
                </span>
                <span className="text-sm">Safe and affordable rides</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-green-100/50">
            Campus Ride Share © 2026
          </p>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <Link
              href="/"
              className="mb-8 flex items-center justify-center gap-3 lg:hidden"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
                🚗
              </div>

              <div>
                <p className="font-bold text-gray-900">
                  Campus Ride
                </p>
                <p className="text-xs text-gray-500">
                  Share your journey
                </p>
              </div>
            </Link>

            {/* Heading */}
            <div className="mb-7">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Create your account
              </h2>

              <p className="mt-2 text-gray-500">
                Join Campus Ride and start sharing your journey.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-4">

              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
                />
              </div>

              {/* College Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  College Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@college.edu"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Confirm Password
                </label>

                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#16834b] focus:ring-4 focus:ring-green-100"
                />
              </div>

              {/* Terms */}
              <label className="flex cursor-pointer gap-3 pt-1 text-sm leading-5 text-gray-500">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 accent-[#16834b]"
                />

                <span>
                  I agree to the{" "}
                  <button
                    type="button"
                    className="font-medium text-[#16834b] hover:underline"
                  >
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    className="font-medium text-[#16834b] hover:underline"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>

              {/* Create Account */}
              <Link
                href="/verification"
                className="block w-full rounded-xl bg-[#16834b] py-3.5 text-center font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#116b3d] hover:shadow-xl"
              >
                Create Account
              </Link>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Google */}
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <span className="text-lg">G</span>
              Sign up with Google
            </button>

            {/* Login */}
            <p className="mt-7 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#16834b] hover:underline"
              >
                Login
              </Link>
            </p>

            {/* Back */}
            <div className="mt-5 text-center">
              <Link
                href="/"
                className="text-sm text-gray-400 transition hover:text-gray-600"
              >
                ← Back to home
              </Link>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}