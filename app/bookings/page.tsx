

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    loadBookings();
  }, []);

  function loadBookings() {
    const savedBookings = localStorage.getItem("campusBookings");

    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch {
        setBookings([]);
      }
    } else {
      setBookings([]);
    }
  }

  function handleCancelBooking(booking: Booking) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(booking.id);

      // Get current bookings
      const savedBookings = localStorage.getItem("campusBookings");

      const currentBookings: Booking[] = savedBookings
        ? JSON.parse(savedBookings)
        : [];

      // Remove selected booking
      const updatedBookings = currentBookings.filter(
        (item) => String(item.id) !== String(booking.id)
      );

      localStorage.setItem(
        "campusBookings",
        JSON.stringify(updatedBookings)
      );

      // Get rides
      const savedRides = localStorage.getItem("campusRides");

      if (savedRides) {
        const rides: Ride[] = JSON.parse(savedRides);

        // Return seats to the original ride
        const updatedRides = rides.map((ride) => {
          if (String(ride.id) === String(booking.rideId)) {
            return {
              ...ride,
              seats: ride.seats + booking.seats,
            };
          }

          return ride;
        });

        localStorage.setItem(
          "campusRides",
          JSON.stringify(updatedRides)
        );
      }

      // Update page immediately
      setBookings(updatedBookings);

      alert("Booking cancelled successfully.");
    } catch (error) {
      console.error("Cancel booking failed:", error);

      alert(
        "Unable to cancel booking. Please try again."
      );
    } finally {
      setCancellingId(null);
    }
  }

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
              <p className="font-bold">
                Campus Ride
              </p>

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

      {/* Page */}
      <div className="mx-auto max-w-5xl px-6 py-8">

        <Link
          href="/dashboard"
          className="text-sm font-semibold text-gray-500 hover:text-[#16834b]"
        >
          ← Back to dashboard
        </Link>

        {/* Header */}
        <div className="mt-6">

          <p className="text-sm font-semibold uppercase tracking-widest text-[#16834b]">
            My Bookings
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Your booked rides
          </h1>

          <p className="mt-2 text-gray-500">
            View and manage all your confirmed rides.
          </p>

        </div>

        {/* Empty State */}
        {bookings.length === 0 ? (
          <section className="mt-8 rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-4xl">
              🎫
            </div>

            <h2 className="mt-5 text-xl font-bold">
              No bookings yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              You haven't booked any rides yet. Find a ride and book a seat
              to see it here.
            </p>

            <Link
              href="/rides"
              className="mt-6 inline-block rounded-xl bg-[#16834b] px-6 py-3 font-semibold text-white transition hover:bg-[#116b3d]"
            >
              Find a Ride →
            </Link>

          </section>
        ) : (

          /* Bookings */
          <section className="mt-8 space-y-5">

            {bookings.map((booking) => (

              <div
                key={booking.id}
                className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
              >

                {/* Top */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                  <div>

                    <div className="flex flex-wrap items-center gap-2">

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-[#16834b]">
                        ✓ {booking.status}
                      </span>

                      <span className="text-xs text-gray-400">
                        Booking #{booking.id}
                      </span>

                    </div>

                    <h2 className="mt-3 text-xl font-bold">
                      {booking.pickup} → {booking.destination}
                    </h2>

                  </div>

                  <div className="text-left sm:text-right">

                    <p className="text-xs text-gray-400">
                      Total paid
                    </p>

                    <p className="mt-1 text-2xl font-bold text-[#16834b]">
                      ₹{booking.total}
                    </p>

                  </div>

                </div>

                {/* Route */}
                <div className="mt-6 rounded-2xl bg-[#f7faf8] p-5">

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div className="flex gap-3">

                      <div className="mt-1 h-3 w-3 rounded-full bg-[#16834b]" />

                      <div>

                        <p className="text-xs text-gray-400">
                          Pickup
                        </p>

                        <p className="mt-1 font-semibold">
                          {booking.pickup}
                        </p>

                      </div>

                    </div>

                    <div className="flex gap-3">

                      <div className="mt-1 h-3 w-3 rounded-full bg-gray-400" />

                      <div>

                        <p className="text-xs text-gray-400">
                          Destination
                        </p>

                        <p className="mt-1 font-semibold">
                          {booking.destination}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                {/* Details */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">

                  <div className="rounded-xl border border-gray-100 p-4">

                    <p className="text-xs text-gray-400">
                      Date
                    </p>

                    <p className="mt-1 font-semibold">
                      {formatDate(booking.date)}
                    </p>

                  </div>

                  <div className="rounded-xl border border-gray-100 p-4">

                    <p className="text-xs text-gray-400">
                      Departure
                    </p>

                    <p className="mt-1 font-semibold">
                      {formatTime(booking.time)}
                    </p>

                  </div>

                  <div className="rounded-xl border border-gray-100 p-4">

                    <p className="text-xs text-gray-400">
                      Seats
                    </p>

                    <p className="mt-1 font-semibold">
                      {booking.seats}
                    </p>

                  </div>

                  <div className="rounded-xl border border-gray-100 p-4">

                    <p className="text-xs text-gray-400">
                      Price / seat
                    </p>

                    <p className="mt-1 font-semibold text-[#16834b]">
                      ₹{booking.price}
                    </p>

                  </div>

                </div>

                {/* Vehicle */}
                <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-5">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                    🚗
                  </div>

                  <div>

                    <p className="text-xs text-gray-400">
                      Vehicle
                    </p>

                    <p className="text-sm font-semibold">
                      {booking.vehicle ||
                        "Vehicle details not provided"}
                    </p>

                  </div>

                </div>

                {/* Actions */}
                <div className="mt-6 grid gap-3 sm:grid-cols-3">

                  <Link
                    href={`/rides/${booking.rideId}`}
                    className="rounded-xl border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    View Ride
                  </Link>

                  <Link
                    href="/rides"
                    className="rounded-xl bg-[#16834b] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#116b3d]"
                  >
                    Find Another Ride
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      handleCancelBooking(booking)
                    }
                    disabled={cancellingId === booking.id}
                    className="rounded-xl border border-red-200 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {cancellingId === booking.id
                      ? "Cancelling..."
                      : "Cancel Booking"}
                  </button>

                </div>

              </div>

            ))}

          </section>
        )}

      </div>
    </main>
  );
}
