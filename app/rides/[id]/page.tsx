
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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

type Booking = {
  id: string;
  rideId: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  seats: number;
  price: number;
  total: number;
  vehicle: string;
  status: string;
};

export default function RideDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();

  const [ride, setRide] = useState<Ride | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState(1);

  useEffect(() => {
    async function loadRide() {
      const { id } = await params;

      const savedRides = localStorage.getItem("campusRides");

      if (!savedRides) {
        setNotFound(true);
        return;
      }

      try {
        const rides: Ride[] = JSON.parse(savedRides);

        const foundRide = rides.find(
          (item) => String(item.id) === String(id)
        );

        if (!foundRide) {
          setNotFound(true);
          return;
        }

        setRide(foundRide);
      } catch {
        setNotFound(true);
      }
    }

    loadRide();
  }, [params]);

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

    const today = new Date();
    const todayString = today.toISOString().split("T")[0];

    if (date === todayString) {
      return "Today";
    }

    const selectedDate = new Date(`${date}T00:00:00`);

    return selectedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  // BOOK RIDE
  function handleBookRide() {
    if (!ride) return;

    const savedBookings = localStorage.getItem("campusBookings");

    let existingBookings: Booking[] = [];

    try {
      existingBookings = savedBookings
        ? JSON.parse(savedBookings)
        : [];
    } catch {
      existingBookings = [];
    }

    const newBooking: Booking = {
      id: `BK-${Date.now()}`,
      rideId: ride.id,
      pickup: ride.pickup,
      destination: ride.destination,
      date: ride.date,
      time: ride.time,
      seats: selectedSeats,
      price: ride.price,
      total: ride.price * selectedSeats,
      vehicle: ride.vehicle,
      status: "Confirmed",
    };

    const updatedBookings = [
      ...existingBookings,
      newBooking,
    ];

    localStorage.setItem(
      "campusBookings",
      JSON.stringify(updatedBookings)
    );

    // Redirect to My Bookings
    router.push("/bookings");
  }

  if (notFound) {
    return (
      <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">
        <nav className="border-b border-gray-100 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
                🚗
              </div>

              <div>
                <p className="font-bold">Campus Ride</p>
                <p className="text-xs text-gray-500">
                  Share your journey
                </p>
              </div>
            </Link>
          </div>
        </nav>

        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <div className="text-5xl">🚗</div>

          <h1 className="mt-5 text-2xl font-bold">
            Ride not found
          </h1>

          <p className="mt-2 text-gray-500">
            This ride may have been removed or is no longer available.
          </p>

          <Link
            href="/rides"
            className="mt-6 inline-block rounded-xl bg-[#16834b] px-6 py-3 font-semibold text-white hover:bg-[#116b3d]"
          >
            ← Back to rides
          </Link>
        </div>
      </main>
    );
  }

  if (!ride) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7faf8]">
        <div className="text-center">
          <div className="text-4xl">🚗</div>

          <p className="mt-3 text-sm text-gray-500">
            Loading ride...
          </p>
        </div>
      </main>
    );
  }

  const total = ride.price * selectedSeats;

  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div>
              <p className="font-bold">Campus Ride</p>

              <p className="text-xs text-gray-500">
                Share your journey
              </p>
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

      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Back */}
        <Link
          href="/rides"
          className="text-sm font-semibold text-gray-500 hover:text-[#16834b]"
        >
          ← Back to rides
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
          {/* LEFT */}
          <div className="space-y-6">

            {/* Route */}
            <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#16834b]">
                    Ride #{ride.id}
                  </p>

                  <h1 className="mt-1 text-2xl font-bold">
                    {ride.pickup} → {ride.destination}
                  </h1>
                </div>

                <div className="rounded-xl bg-green-50 px-4 py-2 text-sm font-semibold text-[#16834b]">
                  Available
                </div>
              </div>

              <div className="mt-8 flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-[#16834b]" />

                  <div className="h-20 w-px border-l border-dashed border-gray-300" />

                  <div className="h-4 w-4 rounded-full bg-gray-400" />
                </div>

                <div className="flex-1">
                  <div>
                    <p className="text-xs text-gray-400">
                      Pickup location
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {ride.pickup}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Selected pickup point
                    </p>
                  </div>

                  <div className="mt-10">
                    <p className="text-xs text-gray-400">
                      Destination
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {ride.destination}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Ride destination
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Ride Information */}
            <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold">
                Ride information
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl bg-[#f7faf8] p-4">
                  <p className="text-xs text-gray-400">
                    Date
                  </p>

                  <p className="mt-2 font-semibold">
                    {formatDate(ride.date)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f7faf8] p-4">
                  <p className="text-xs text-gray-400">
                    Departure
                  </p>

                  <p className="mt-2 font-semibold">
                    {formatTime(ride.time)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f7faf8] p-4">
                  <p className="text-xs text-gray-400">
                    Seats
                  </p>

                  <p className="mt-2 font-semibold">
                    {ride.seats} available
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f7faf8] p-4">
                  <p className="text-xs text-gray-400">
                    Price
                  </p>

                  <p className="mt-2 font-semibold text-[#16834b]">
                    ₹{ride.price}
                  </p>
                </div>
              </div>
            </section>

            {/* Vehicle */}
            <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold">
                Vehicle details
              </h2>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-2xl">
                  🚗
                </div>

                <div>
                  <p className="font-semibold">
                    {ride.vehicle || "Vehicle details not provided"}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Driver's vehicle
                  </p>
                </div>
              </div>
            </section>

            {/* Driver */}
            <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold">
                About your driver
              </h2>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-[#16834b]">
                  Y
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold">
                      You
                    </p>

                    <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-[#16834b]">
                      VERIFIED
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    New driver · Student
                  </p>
                </div>
              </div>

              {ride.note && (
                <div className="mt-6 border-t border-gray-100 pt-6">
                  <p className="text-sm leading-6 text-gray-500">
                    {ride.note}
                  </p>
                </div>
              )}
            </section>

            {/* Safety */}
            <section className="rounded-2xl bg-[#123c29] p-6 text-white">
              <div className="flex gap-4">
                <div className="text-2xl">
                  🛡️
                </div>

                <div>
                  <h3 className="font-bold">
                    Ride safely
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-green-50/70">
                    Meet your driver at the selected pickup point and verify
                    their profile before starting the ride.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT BOOKING CARD */}
          <aside className="lg:sticky lg:top-6 lg:h-fit">
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg shadow-green-900/5">
              <p className="text-sm text-gray-500">
                Price per seat
              </p>

              <div className="mt-1 flex items-end gap-2">
                <span className="text-4xl font-bold">
                  ₹{ride.price}
                </span>

                <span className="mb-1 text-sm text-gray-400">
                  / passenger
                </span>
              </div>

              <div className="my-6 h-px bg-gray-100" />

              {/* Seats */}
              <label className="text-sm font-semibold text-gray-700">
                Number of seats
              </label>

              <select
                value={selectedSeats}
                onChange={(e) =>
                  setSelectedSeats(Number(e.target.value))
                }
                className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#16834b]"
              >
                {Array.from(
                  { length: ride.seats },
                  (_, index) => index + 1
                ).map((seat) => (
                  <option key={seat} value={seat}>
                    {seat} {seat === 1 ? "seat" : "seats"}
                  </option>
                ))}
              </select>

              {/* Total */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Total
                </span>

                <span className="text-xl font-bold">
                  ₹{total}
                </span>
              </div>

              {/* BOOK BUTTON */}
              <button
                type="button"
                onClick={handleBookRide}
                className="mt-6 w-full rounded-xl bg-[#16834b] py-4 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#116b3d]"
              >
                Book This Ride
              </button>

              <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                Your booking will appear in your My Bookings section.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}