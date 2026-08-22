"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Ride = {
  id: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  seats: number;
  price: number;
  vehicle: string;
  note: string;
};

export default function OfferRidePage() {
  const router = useRouter();

  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState("1");
  const [price, setPrice] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !pickup.trim() ||
      !destination.trim() ||
      !date ||
      !time ||
      !price ||
      !vehicle.trim()
    ) {
      setError("Please fill all required fields.");
      return;
    }

    const newRide: Ride = {
      id: Date.now().toString(),
      pickup: pickup.trim(),
      destination: destination.trim(),
      date,
      time,
      seats: Number(seats),
      price: Number(price),
      vehicle: vehicle.trim(),
      note: note.trim(),
    };

    const existingRides: Ride[] = JSON.parse(
      localStorage.getItem("campusRides") || "[]"
    );

    localStorage.setItem(
      "campusRides",
      JSON.stringify([...existingRides, newRide])
    );

    router.push("/rides");
  }

  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div>
              <p className="font-bold">Campus Ride</p>
              <p className="text-xs text-gray-500">Share your journey</p>
            </div>
          </Link>

          <Link
            href="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-[#16834b]"
          >
            Y
          </Link>
        </div>
      </nav>

      {/* Page */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-gray-500 hover:text-[#16834b]"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-6">
          <h1 className="text-3xl font-bold">Offer a Ride</h1>

          <p className="mt-2 text-gray-500">
            Share your ride with fellow students and split the travel cost.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">Ride details</h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter the details of your journey.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Pickup */}
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Pickup location
                </label>

                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g. College Gate"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#16834b] focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Destination */}
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Destination
                </label>

                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Main Road"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#16834b] focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Date + Time */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Date
                  </label>

                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Departure time
                  </label>

                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
                  />
                </div>
              </div>

              {/* Seats + Price */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Available seats
                  </label>

                  <select
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
                  >
                    <option value="1">1 seat</option>
                    <option value="2">2 seats</option>
                    <option value="3">3 seats</option>
                    <option value="4">4 seats</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Price per seat
                  </label>

                  <div className="relative mt-2">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                      ₹
                    </span>

                    <input
                      type="number"
                      min="0"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="20"
                      className="w-full rounded-xl border border-gray-200 py-3.5 pl-9 pr-4 text-sm outline-none focus:border-[#16834b]"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle */}
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Vehicle details
                </label>

                <input
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="e.g. Honda Activa · White"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
                />
              </div>

              {/* Ride Note */}
              <div>
                <label className="text-sm font-semibold text-gray-700">
                  Ride note{" "}
                  <span className="font-normal text-gray-400">
                    (optional)
                  </span>
                </label>

                <textarea
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add any information passengers should know..."
                  className="mt-2 w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
                />
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              {/* Safety */}
              <div className="rounded-2xl bg-green-50 p-5">
                <div className="flex gap-3">
                  <div className="text-xl">🛡️</div>

                  <div>
                    <h3 className="font-semibold text-[#123c29]">
                      Keep your ride safe
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      Only share your ride with verified students and meet
                      passengers at the selected pickup location.
                    </p>
                  </div>
                </div>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#16834b] py-4 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#116b3d]"
              >
                Publish Ride
              </button>
            </form>
          </section>

          {/* Preview */}
          <aside className="lg:sticky lg:top-6 lg:h-fit">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-[#16834b]">
                Preview
              </p>

              <h2 className="mt-2 text-xl font-bold">
                Your ride will look like this
              </h2>

              <div className="mt-6 rounded-2xl bg-[#f7faf8] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-lg">
                    🚗
                  </div>

                  <div>
                    <p className="font-semibold">
                      {vehicle || "Your Ride"}
                    </p>

                    <p className="text-xs text-gray-500">
                      Available for students
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-[#16834b]" />

                    <div className="h-16 w-px border-l border-dashed border-gray-300" />

                    <div className="h-3 w-3 rounded-full bg-gray-400" />
                  </div>

                  <div className="space-y-7">
                    <div>
                      <p className="text-xs text-gray-400">Pickup</p>

                      <p className="mt-1 font-semibold">
                        {pickup || "College Gate"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Destination
                      </p>

                      <p className="mt-1 font-semibold">
                        {destination || "Main Road"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#f7faf8] p-4">
                  <p className="text-xs text-gray-400">Departure</p>

                  <p className="mt-1 font-semibold">
                    {time || "8:30 AM"}
                  </p>
                </div>

                <div className="rounded-xl bg-[#f7faf8] p-4">
                  <p className="text-xs text-gray-400">Seats</p>

                  <p className="mt-1 font-semibold">
                    {seats} available
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f7faf8] p-4">
                <span className="text-sm text-gray-500">
                  Price per seat
                </span>

                <span className="text-lg font-bold text-[#16834b]">
                  ₹{price || "20"}
                </span>
              </div>

              <p className="mt-5 text-center text-xs leading-5 text-gray-400">
                Your ride will be saved when you click Publish Ride.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}