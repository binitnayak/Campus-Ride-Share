

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

export default function DashboardPage() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    loadDashboardData();

    const handleStorage = () => {
      loadDashboardData();
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  function loadDashboardData() {
    try {
      const savedRides = localStorage.getItem("campusRides");
      const savedBookings = localStorage.getItem("campusBookings");

      if (savedRides) {
        setRides(JSON.parse(savedRides));
      } else {
        setRides([]);
      }

      if (savedBookings) {
        setBookings(JSON.parse(savedBookings));
      } else {
        setBookings([]);
      }
    } catch {
      setRides([]);
      setBookings([]);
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

  const availableRides = rides.filter(
    (ride) => Number(ride.seats) > 0
  );

  const upcomingBooking = bookings.length > 0 ? bookings[0] : null;

  const ridesShared = rides.length;

  const moneySaved = bookings.reduce(
    (total, booking) => total + Number(booking.total || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#f7faf8] text-[#10231a]">

      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16834b] text-xl text-white">
              🚗
            </div>

            <div>
              <p className="font-bold leading-tight">
                Campus Ride
              </p>

              <p className="text-xs text-gray-500">
                Share your journey
              </p>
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
              <p className="text-sm font-semibold">
                Your Profile
              </p>

              <p className="text-xs text-gray-500">
                Verified Student
              </p>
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

                <h2 className="text-xl font-bold">
                  Find a Ride
                </h2>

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

                <h2 className="text-xl font-bold">
                  Offer a Ride
                </h2>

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

          {/* Available Rides */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

            <p className="text-sm text-gray-500">
              Available Rides
            </p>

            <p className="mt-2 text-3xl font-bold">
              {availableRides.length}
            </p>

            <p className="mt-1 text-xs text-[#16834b]">
              Currently available
            </p>

          </div>

          {/* Bookings */}
          <Link
            href="/bookings"
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
          >

            <p className="text-sm text-gray-500">
              My Bookings
            </p>

            <p className="mt-2 text-3xl font-bold">
              {bookings.length}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Confirmed bookings
            </p>

          </Link>

          {/* Rides Shared */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

            <p className="text-sm text-gray-500">
              Rides Shared
            </p>

            <p className="mt-2 text-3xl font-bold">
              {ridesShared}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Your published rides
            </p>

          </div>

          {/* Money */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

            <p className="text-sm text-gray-500">
              Booking Value
            </p>

            <p className="mt-2 text-3xl font-bold">
              ₹{moneySaved}
            </p>

            <p className="mt-1 text-xs text-[#16834b]">
              Total booked value
            </p>

          </div>

        </section>

        {/* Upcoming Booking */}
        <section className="mt-8">

          <div className="mb-4 flex items-center justify-between">

            <div>

              <h2 className="text-xl font-bold">
                Your Upcoming Ride
              </h2>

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

          {upcomingBooking ? (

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

                      <p className="text-xs text-gray-400">
                        Pickup
                      </p>

                      <p className="font-semibold">
                        {upcomingBooking.pickup}
                      </p>

                    </div>

                    <div className="mt-6">

                      <p className="text-xs text-gray-400">
                        Destination
                      </p>

                      <p className="font-semibold">
                        {upcomingBooking.destination}
                      </p>

                    </div>

                  </div>

                </div>

                {/* Date */}
                <div className="rounded-xl bg-green-50 px-5 py-4">

                  <p className="text-xs text-gray-500">
                    {formatDate(upcomingBooking.date)}
                  </p>

                  <p className="mt-1 text-lg font-bold text-[#16834b]">
                    {formatTime(upcomingBooking.time)}
                  </p>

                </div>

                {/* Booking */}
                <div>

                  <p className="text-xs text-gray-400">
                    Booking
                  </p>

                  <p className="mt-1 font-semibold">
                    {upcomingBooking.seats}{" "}
                    {upcomingBooking.seats === 1
                      ? "seat"
                      : "seats"}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    ₹{upcomingBooking.total} total
                  </p>

                </div>

                {/* View */}
                <Link
                  href={`/rides/${upcomingBooking.rideId}`}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  View Ride
                </Link>

              </div>

            </div>

          ) : (

            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">

              <div className="text-4xl">
                🎫
              </div>

              <h3 className="mt-3 font-bold">
                No upcoming bookings
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Find a ride and book your next journey.
              </p>

              <Link
                href="/rides"
                className="mt-5 inline-block rounded-xl bg-[#16834b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#116b3d]"
              >
                Find a Ride →
              </Link>

            </div>

          )}

        </section>

        {/* Available Rides */}
        <section className="mt-10">

          <div className="mb-5 flex items-end justify-between">

            <div>

              <h2 className="text-xl font-bold">
                Rides Near You
              </h2>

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

          {availableRides.length === 0 ? (

            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">

              <div className="text-4xl">
                🚗
              </div>

              <h3 className="mt-3 font-bold">
                No rides available
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Be the first person to offer a ride.
              </p>

              <Link
                href="/offer-ride"
                className="mt-5 inline-block rounded-xl bg-[#16834b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#116b3d]"
              >
                Offer a Ride →
              </Link>

            </div>

          ) : (

            <div className="grid gap-4 lg:grid-cols-3">

              {availableRides.slice(0, 3).map((ride) => (

                <Link
                  key={ride.id}
                  href={`/rides/${ride.id}`}
                  className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
                >

                  {/* Vehicle */}
                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-lg">
                        🚗
                      </div>

                      <div>

                        <p className="font-semibold">
                          Student Driver
                        </p>

                        <p className="text-xs text-gray-500">
                          ✓ Verified student
                        </p>

                      </div>

                    </div>

                    <span className="text-lg font-bold text-[#16834b]">
                      ₹{ride.price}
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

                          <p className="text-xs text-gray-400">
                            From
                          </p>

                          <p className="text-sm font-semibold">
                            {ride.pickup}
                          </p>

                        </div>

                        <div>

                          <p className="text-xs text-gray-400">
                            To
                          </p>

                          <p className="text-sm font-semibold">
                            {ride.destination}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">

                    <span>
                      🕐 {formatTime(ride.time)}
                    </span>

                    <span>
                      🪑 {ride.seats} seats left
                    </span>

                  </div>

                  <div className="mt-4 text-sm font-semibold text-[#16834b]">
                    View ride →
                  </div>

                </Link>

              ))}

            </div>

          )}

        </section>

        {/* Safety */}
        <section className="mt-10 rounded-2xl bg-[#123c29] p-6 text-white sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                🛡️
              </div>

              <div>

                <h3 className="font-bold">
                  Your safety matters
                </h3>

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