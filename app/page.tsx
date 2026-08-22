import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Find a Ride",
    description:
      "Search for verified students travelling on the same route as you.",
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Send a ride request and connect with your fellow campus students.",
  },
  {
    number: "03",
    title: "Travel Together",
    description:
      "Share the journey, split the cost and reach your destination easily.",
  },
];

const features = [
  {
    icon: "✓",
    title: "Verified Students",
    description:
      "Only verified college students can use the platform.",
  },
  {
    icon: "↗",
    title: "Affordable Travel",
    description:
      "Share your journey and reduce your daily travel expenses.",
  },
  {
    icon: "⌁",
    title: "Easy to Use",
    description:
      "Find or offer a ride in just a few simple steps.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">
      {/* Navbar */}
      <nav className="border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white shadow-sm">
              🚗
            </div>

            <div>
              <p className="text-base font-bold leading-tight">
                Campus Ride
              </p>
              <p className="text-xs text-gray-500">Share your journey</p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#how-it-works" className="transition hover:text-[#16834b]">
              How it works
            </a>
            <a href="#features" className="transition hover:text-[#16834b]">
              Features
            </a>
            <a href="#safety" className="transition hover:text-[#16834b]">
              Safety
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 sm:block"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-[#16834b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#116b3d] hover:shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          {/* Hero Text */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-[#16834b]">
              <span className="h-2 w-2 rounded-full bg-[#16834b]" />
              Built for campus students
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
              Share the ride,
              <br />
              <span className="text-[#16834b]">simplify your journey.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Find trusted students going your way or offer your empty seats.
              Make your daily campus commute easier, safer and more affordable.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/rides"
                className="rounded-xl bg-[#16834b] px-6 py-3.5 text-center font-semibold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-[#116b3d]"
              >
                Find a Ride →
              </Link>

              <Link
                href="/offer-ride"
                className="rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-center font-semibold text-gray-700 shadow-sm transition hover:border-green-200 hover:bg-green-50"
              >
                Offer a Ride
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <span className="text-[#16834b]">✓</span>
                Verified students
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#16834b]">✓</span>
                Easy booking
              </span>

              <span className="flex items-center gap-2">
                <span className="text-[#16834b]">✓</span>
                Campus focused
              </span>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative">
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-green-200/40 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-emerald-100 blur-3xl" />

            <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-green-900/10">
              <div className="rounded-[1.5rem] bg-[#e9f6ed] p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Today's commute
                    </p>
                    <h3 className="mt-1 text-xl font-bold">
                      College → Main Road
                    </h3>
                  </div>

                  <div className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#16834b]">
                    2 seats
                  </div>
                </div>

                {/* Simple car illustration */}
                <div className="relative mx-auto flex h-44 max-w-md items-end justify-center">
                  <div className="absolute bottom-5 h-20 w-72 rounded-[2rem] bg-[#16834b] shadow-xl">
                    <div className="absolute left-12 top-3 h-10 w-20 rounded-t-2xl bg-white/90" />
                    <div className="absolute right-12 top-3 h-10 w-20 rounded-t-2xl bg-white/90" />

                    <div className="absolute -bottom-4 left-10 h-10 w-10 rounded-full border-4 border-white bg-gray-800" />
                    <div className="absolute -bottom-4 right-10 h-10 w-10 rounded-full border-4 border-white bg-gray-800" />
                  </div>

                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-5xl">
                    🚗
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-[#16834b]">
                        R
                      </div>

                      <div>
                        <p className="font-semibold">Rahul Kumar</p>
                        <p className="text-xs text-gray-500">
                          ⭐ 4.8 · Verified Student
                        </p>
                      </div>
                    </div>

                    <span className="text-sm font-semibold text-[#16834b]">
                      ₹20
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-[#16834b]">
              Simple process
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              How Campus Ride works
            </h2>

            <p className="mt-4 text-gray-600">
              Getting a ride or sharing your empty seat takes only a few steps.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-gray-100 bg-[#f8fbf9] p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#16834b]">
                    {step.number}
                  </span>

                  <div className="h-px flex-1 bg-green-100 mx-4" />
                </div>

                <h3 className="mt-8 text-xl font-bold">{step.title}</h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#16834b]">
                Why Campus Ride
              </p>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Built around your campus life.
              </h2>

              <p className="mt-5 max-w-lg leading-7 text-gray-600">
                No complicated booking process. Just connect with verified
                students travelling in the same direction.
              </p>
            </div>

            <div className="grid gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 font-bold text-[#16834b]">
                    {feature.icon}
                  </div>

                  <div>
                    <h3 className="font-bold">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Safety CTA */}
      <section id="safety" className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#123c29] px-8 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
              Safety first
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Ride with people you can trust.
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-green-50/70">
              Every student can be verified before joining the ride-sharing
              community.
            </p>
          </div>

          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-xl bg-white px-6 py-3.5 font-semibold text-[#123c29] transition hover:bg-green-50 lg:mt-0"
          >
            Join Campus Ride
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-gray-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16834b] text-white">
              🚗
            </span>
            Campus Ride Share
          </div>

          <p>© 2026 Campus Ride Share. Built for campus communities.</p>
        </div>
      </footer>
    </main>
  );
}