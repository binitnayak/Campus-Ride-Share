
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Ride = {
  id: string | number;
  name: string;
  initials: string;
  rating: string;
  from: string;
  to: string;
  time: string;
  date: string;
  seats: number;
  price: string;
  vehicle?: string;
  note?: string;
};

const defaultRides: Ride[] = [
  {
    id: 1,
    name: "Rahul Kumar",
    initials: "RK",
    rating: "4.8",
    from: "College Gate",
    to: "Main Road",
    time: "8:30 AM",
    date: "Today",
    seats: 2,
    price: "₹20",
  },
  {
    id: 2,
    name: "Ankit Singh",
    initials: "AS",
    rating: "4.9",
    from: "College Gate",
    to: "Railway Station",
    time: "9:00 AM",
    date: "Today",
    seats: 3,
    price: "₹30",
  },
  {
    id: 3,
    name: "Priya Sharma",
    initials: "PS",
    rating: "4.7",
    from: "Main Gate",
    to: "City Center",
    time: "10:15 AM",
    date: "Today",
    seats: 1,
    price: "₹25",
  },
];

export default function RidesPage() {
  const [rides, setRides] = useState<Ride[]>(defaultRides);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  useEffect(() => {
    const savedRides = localStorage.getItem("campusRides");

    if (!savedRides) {
      return;
    }

    try {
      const parsedRides = JSON.parse(savedRides);

      const formattedRides: Ride[] = parsedRides.map((ride: any) => ({
        id: ride.id,
        name: "You",
        initials: "Y",
        rating: "New",
        from: ride.pickup,
        to: ride.destination,
        time: formatTime(ride.time),
        date: formatDate(ride.date),
        seats: ride.seats,
        price: `₹${ride.price}`,
        vehicle: ride.vehicle,
        note: ride.note,
      }));

      setRides([...formattedRides, ...defaultRides]);
    } catch {
      console.error("Could not load saved rides.");
    }
  }, []);

  function formatTime(time: string) {
    if (!time) return "Time not set";

    const [hours, minutes] = time.split(":");
    const hour = Number(hours);

    const suffix = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;

    return `${formattedHour}:${minutes} ${suffix}`;
  }

  function formatDate(date: string) {
    if (!date) return "Date not set";

    const selectedDate = new Date(`${date}T00:00:00`);
    const today = new Date();

    const todayString = today.toISOString().split("T")[0];

    if (date === todayString) {
      return "Today";
    }

    return selectedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function handleSearch() {
    let filtered = [...rides];

    if (from.trim()) {
      filtered = filtered.filter((ride) =>
        ride.from.toLowerCase().includes(from.toLowerCase())
      );
    }

    if (to.trim()) {
      filtered = filtered.filter((ride) =>
        ride.to.toLowerCase().includes(to.toLowerCase())
      );
    }

    if (date) {
      filtered = filtered.filter((ride) => {
        return ride.date === formatDate(date);
      });
    }

    if (passengers) {
      const requiredSeats = Number(passengers);

      filtered = filtered.filter(
        (ride) => ride.seats >= requiredSeats
      );
    }

    setRides(filtered);
  }

  function showAllRides() {
    const savedRides = localStorage.getItem("campusRides");

    if (!savedRides) {
      setRides(defaultRides);
      return;
    }

    try {
      const parsedRides = JSON.parse(savedRides);

      const formattedRides: Ride[] = parsedRides.map((ride: any) => ({
        id: ride.id,
        name: "You",
        initials: "Y",
        rating: "New",
        from: ride.pickup,
        to: ride.destination,
        time: formatTime(ride.time),
        date: formatDate(ride.date),
        seats: ride.seats,
        price: `₹${ride.price}`,
        vehicle: ride.vehicle,
        note: ride.note,
      }));

      setRides([...formattedRides, ...defaultRides]);
    } catch {
      setRides(defaultRides);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div>
              <p className="font-bold leading-tight">Campus Ride</p>
              <p className="text-xs text-gray-500">
                Share your journey
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-600 hover:text-[#16834b]"
            >
              Dashboard
            </Link>

            <Link
              href="/rides"
              className="text-sm font-semibold text-[#16834b]"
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

          <Link
            href="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-[#16834b]"
          >
            Y
          </Link>
        </div>
      </nav>

      {/* Page */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#16834b]">
            Find a ride
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Where are you going?
          </h1>

          <p className="mt-2 text-gray-500">
            Find a verified student travelling your way.
          </p>
        </div>

        {/* Search Box */}
        <section className="mt-8 rounded-3xl bg-white p-5 shadow-lg shadow-green-900/5 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr_180px_150px_auto]">
            {/* From */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                From
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3.5 focus-within:border-[#16834b]">
                <span className="text-[#16834b]">●</span>

                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="College Gate"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* To */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                To
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3.5 focus-within:border-[#16834b]">
                <span className="text-gray-500">●</span>

                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Main Road"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
              />
            </div>

            {/* Passengers */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                Passengers
              </label>

              <select
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
              </select>
            </div>

            {/* Search */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleSearch}
                className="w-full rounded-xl bg-[#16834b] px-6 py-3.5 font-semibold text-white transition hover:bg-[#116b3d] lg:w-auto"
              >
                Search
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="text-xs font-semibold text-gray-500">
              Quick filters:
            </span>

            <button
              type="button"
              onClick={showAllRides}
              className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-[#16834b]"
            >
              All Rides
            </button>

            <button
              type="button"
              onClick={() => {
                setFrom("College Gate");
                setTo("");
                handleSearch();
              }}
              className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
            >
              College Gate
            </button>

            <button
              type="button"
              onClick={() => {
                setFrom("");
                setTo("Main Road");
                handleSearch();
              }}
              className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
            >
              Main Road
            </button>

            <button
              type="button"
              onClick={() => {
                const filtered = rides.filter(
                  (ride) => Number(ride.price.replace("₹", "")) < 30
                );

                setRides(filtered);
              }}
              className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
            >
              Under ₹30
            </button>
          </div>
        </section>

        {/* Results Header */}
        <div className="mt-10 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold">
              Available rides
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {rides.length} rides found
            </p>
          </div>

          <select
            onChange={(e) => {
              const value = e.target.value;

              const sorted = [...rides];

              if (value === "Lowest Price") {
                sorted.sort(
                  (a, b) =>
                    Number(a.price.replace("₹", "")) -
                    Number(b.price.replace("₹", ""))
                );
              }

              if (value === "Earliest Time") {
                sorted.sort((a, b) =>
                  a.time.localeCompare(b.time)
                );
              }

              setRides(sorted);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none"
          >
            <option>Recommended</option>
            <option>Lowest Price</option>
            <option>Earliest Time</option>
          </select>
        </div>

        {/* Ride Cards */}
        {rides.length > 0 ? (
          <section className="mt-5 grid gap-5 lg:grid-cols-2">
            {rides.map((ride) => (
              <Link
                key={ride.id}
                href={`/rides/${ride.id}`}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
              >
                {/* Top */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 font-bold text-[#16834b]">
                      {ride.initials}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold">{ride.name}</p>

                        <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-[#16834b]">
                          VERIFIED
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-gray-500">
                        ⭐ {ride.rating} · Student
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xl font-bold text-[#16834b]">
                      {ride.price}
                    </p>

                    <p className="text-xs text-gray-400">
                      per seat
                    </p>
                  </div>
                </div>

                {/* Route */}
                <div className="mt-6 rounded-2xl bg-[#f7faf8] p-5">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="mt-1 h-3 w-3 rounded-full bg-[#16834b]" />

                      <div className="h-12 w-px border-l border-dashed border-gray-300" />

                      <div className="h-3 w-3 rounded-full bg-gray-400" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-400">
                            Pickup
                          </p>

                          <p className="mt-1 font-semibold">
                            {ride.from}
                          </p>
                        </div>

                        <p className="text-sm font-semibold text-gray-600">
                          {ride.time}
                        </p>
                      </div>

                      <div className="mt-8">
                        <p className="text-xs text-gray-400">
                          Destination
                        </p>

                        <p className="mt-1 font-semibold">
                          {ride.to}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom */}
                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-5 text-sm text-gray-500">
                    <span>📅 {ride.date}</span>
                    <span>🪑 {ride.seats} seats left</span>
                  </div>

                  <span className="rounded-xl bg-[#16834b] px-5 py-2.5 text-center text-sm font-semibold text-white transition group-hover:bg-[#116b3d]">
                    View Ride →
                  </span>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <div className="text-4xl">🚗</div>

            <p className="mt-4 font-semibold text-gray-700">
              No rides found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your pickup location, destination or date.
            </p>

            <button
              type="button"
              onClick={showAllRides}
              className="mt-5 rounded-xl bg-[#16834b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#116b3d]"
            >
              Show All Rides
            </button>
          </div>
        )}
      </div>
    </main>
  );
}