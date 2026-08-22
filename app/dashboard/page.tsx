"use client";

import Link from "next/link";

const rides = [
  {
    id: 1,
    name: "Rahul Kumar",
    initials: "RK",
    from: "College Gate",
    to: "Main Road",
    time: "8:30 AM",
    seats: 2,
    price: "₹20",
    rating: "4.8",
  },
  {
    id: 2,
    name: "Ankit Singh",
    initials: "AS",
    from: "College Gate",
    to: "Railway Station",
    time: "9:00 AM",
    seats: 3,
    price: "₹30",
    rating: "4.9",
  },
  {
    id: 3,
    name: "Priya Sharma",
    initials: "PS",
    from: "Main Gate",
    to: "City Center",
    time: "10:15 AM",
    seats: 1,
    price: "₹25",
    rating: "4.7",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">

      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div>
              <p className="font-bold leading-tight">Campus Ride</p>
              <p className="text-xs text-gray-500">Share your journey</p>
            </div>
          </Link>

          {/* Navigation */}
          <div className="hidden items-center gap-7 md:flex">
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-[#16834b]"
            >
              Dashboard
            </Link>

            <Link
              href="/rides"
              className="text-sm font-medium text-gray-600 hover:text-[#16834b]"
            >
              Find Ride
            </Link>

            <Link
              href="/offer-ride"
              className="text-sm font-medium text-gray-600 hover:text-[#16834b]"
            >
              Offer Ride
            </Link>

            <Link
              href="/bookings"
              className="text-sm font-medium text-gray-600 hover:text-[#16834b]"
            >
              My Bookings
            </Link>
          </div>

          {/* Profile */}
          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-gray-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-[#16834b]">
              Y
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold">Your Profile</p>
              <p className="text-xs text-gray-500">Verified Student</p>
            </div>
          </Link>
        </div>
      </nav>

      {/* Main */}
      <div className="mx-auto max-w-7xl px-6 py-8">

        {/* Welcome */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#16834b]">
              Tuesday, August 22
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Good evening, Student 👋
            </h1>

            <p className="mt-2 text-gray-500">
              Ready to find your next ride?
            </p>
          </div>

          <Link
            href="/offer-ride"
            className="inline-flex w-fit items-center rounded-xl bg-[#16834b] px-5 py-3 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#116b3d]"
          >
            + Offer a Ride
          </Link>
        </section>

        {/* Quick Actions */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">

          <Link
            href="/rides"
            className="group rounded-2xl bg-[#16834b] p-6 text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
                  🔍
                </div>

                <h2 className="text-xl font-bold">Find a Ride</h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-green-50/75">
                  Search available rides going to your destination.
                </p>
              </div>

              <span className="text-2xl transition group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>

          <Link
            href="/offer-ride"
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
                  🚗
                </div>

                <h2 className="text-xl font-bold">Offer a Ride</h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  Have an empty seat? Share your ride with fellow students.
                </p>
              </div>

              <span className="text-2xl text-gray-400 transition group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        </section>

        {/* Stats */}
        <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Available Rides</p>
            <p className="mt-2 text-3xl font-bold">12</p>
            <p className="mt-1 text-xs text-[#16834b]">Today</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">My Bookings</p>
            <p className="mt-2 text-3xl font-bold">3</p>
            <p className="mt-1 text-xs text-gray-500">This month</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Rides Shared</p>
            <p className="mt-2 text-3xl font-bold">8</p>
            <p className="mt-1 text-xs text-gray-500">Total</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Money Saved</p>
            <p className="mt-2 text-3xl font-bold">₹420</p>
            <p className="mt-1 text-xs text-[#16834b]">Estimated</p>
          </div>
        </section>

        {/* Upcoming Ride */}
        <section className="mt-8">

          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Your Upcoming Ride</h2>
              <p className="mt-1 text-sm text-gray-500">
                Your next scheduled journey
              </p>
            </div>

            <Link
              href="/bookings"
              className="text-sm font-semibold text-[#16834b] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              {/* Route */}
              <div className="flex items-center gap-5">

                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-[#16834b]" />
                  <div className="h-12 w-px border-l border-dashed border-gray-300" />
                  <div className="h-3 w-3 rounded-full bg-gray-400" />
                </div>

                <div>
                  <div>
                    <p className="text-xs text-gray-400">Pickup</p>
                    <p className="font-semibold">College Gate</p>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs text-gray-400">Destination</p>
                    <p className="font-semibold">Main Road</p>
                  </div>
                </div>

              </div>

              {/* Date */}
              <div className="rounded-xl bg-green-50 px-5 py-4">
                <p className="text-xs text-gray-500">Tomorrow</p>
                <p className="mt-1 text-lg font-bold text-[#16834b]">
                  8:30 AM
                </p>
              </div>

              {/* Driver */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 font-bold text-[#16834b]">
                  RK
                </div>

                <div>
                  <p className="font-semibold">Rahul Kumar</p>
                  <p className="text-xs text-gray-500">
                    ⭐ 4.8 · Verified
                  </p>
                </div>
              </div>

              <Link
                href="/rides/1"
                className="rounded-xl border border-gray-200 px-5 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                View Ride
              </Link>

            </div>
          </div>
        </section>

        {/* Available Rides */}
        <section className="mt-10">

          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold">Rides Near You</h2>
              <p className="mt-1 text-sm text-gray-500">
                Available rides from your campus
              </p>
            </div>

            <Link
              href="/rides"
              className="text-sm font-semibold text-[#16834b] hover:underline"
            >
              See all
            </Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">

            {rides.map((ride) => (
              <Link
                key={ride.id}
                href={`/rides/${ride.id}`}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                {/* Driver */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 font-bold text-[#16834b]">
                      {ride.initials}
                    </div>

                    <div>
                      <p className="font-semibold">{ride.name}</p>
                      <p className="text-xs text-gray-500">
                        ⭐ {ride.rating} · Verified
                      </p>
                    </div>
                  </div>

                  <span className="text-lg font-bold text-[#16834b]">
                    {ride.price}
                  </span>
                </div>

                {/* Route */}
                <div className="mt-5 rounded-xl bg-[#f7faf8] p-4">

                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#16834b]" />
                      <div className="h-7 w-px border-l border-dashed border-gray-300" />
                      <div className="h-2.5 w-2.5 rounded-full bg-gray-400" />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-gray-400">From</p>
                        <p className="text-sm font-semibold">
                          {ride.from}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">To</p>
                        <p className="text-sm font-semibold">
                          {ride.to}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>🕐 {ride.time}</span>
                  <span>🪑 {ride.seats} seats left</span>
                </div>

                <div className="mt-4 text-sm font-semibold text-[#16834b]">
                  View ride →
                </div>
              </Link>
            ))}

          </div>
        </section>

        {/* Safety Banner */}
        <section className="mt-10 rounded-2xl bg-[#123c29] p-6 text-white sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                🛡️
              </div>

              <div>
                <h3 className="font-bold">Your safety matters</h3>

                <p className="mt-1 max-w-xl text-sm leading-6 text-green-50/70">
                  Campus Ride is designed for verified students. Always check
                  the driver's profile before booking a ride.
                </p>
              </div>
            </div>

            <Link
              href="/profile"
              className="shrink-0 rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-[#123c29] hover:bg-green-50"
            >
              View Profile
            </Link>

          </div>
        </section>

      </div>
    </main>
  );
}