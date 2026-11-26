
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  LogOut,
  ShieldCheck,
  Stethoscope,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";
import heroPoster from "../assets/photos/image.png";

export default function Navbar({ hideHero = false }) {
  const {
    currentUser,
    userProfile,
    role,
    authLoading,
    logout,
  } = useAuth();

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();

  const displayName =
    userProfile?.fullName ||
    currentUser?.displayName ||
    currentUser?.email?.split("@")[0] ||
    "User";

  const links = [
    { to: "/", label: "Home" },
    { to: "/doctors", label: "Doctors" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      setProfileDropdownOpen(false);
      setMobileOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const getDashboardPath = () => {
    if (role === "admin") return "/admin/dashboard";
    if (role === "doctor") return "/doctor/dashboard";
    return "/patient/dashboard";
  };

  return (
    <>
      {/* Navigation */}
      <header className="cp-public-navbar sticky top-0 z-50">
        <nav className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between gap-5 px-5 lg:px-10">

          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="CarePlus Clinic home"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-900 text-white ring-1 ring-white/20">
              <HeartPulse className="h-6 w-6" />
            </span>

            <span className="leading-tight">
              <span className="block text-[23px] font-bold tracking-tight text-white">
                CarePlus
              </span>

              <span className="block text-[10px] font-semibold uppercase tracking-[.17em] text-rose-200">
                Clinic Management
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="cp-public-link"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Navigation Actions */}
          <div className="flex items-center gap-2.5">

            {/* Authentication Loading */}
            {authLoading ? (
              <div className="h-10 w-28 animate-pulse rounded-full bg-white/10" />
            ) : !currentUser ? (

              /* Guest Actions */
              <div className="hidden items-center gap-2 sm:flex">
                <Link to="/login" className="cp-nav-outline">
                  Sign In
                </Link>

                <Link to="/register" className="cp-nav-primary">
                  Create Account
                </Link>
              </div>
            ) : (

              /* Authenticated User Actions */
              <div className="relative hidden items-center gap-2 sm:flex">

                {role === "admin" && (
                  <Link to="/admin/dashboard" className="cp-nav-outline">
                    <ShieldCheck className="h-4 w-4" />
                    Admin Portal
                  </Link>
                )}

                {role === "doctor" && (
                  <Link to="/doctor/dashboard" className="cp-nav-outline">
                    <Stethoscope className="h-4 w-4" />
                    Doctor Portal
                  </Link>
                )}

                {/* Notifications */}
                <NotificationBell
                  role={role || "patient"}
                  patientId={currentUser.uid}
                  userEmail={userProfile?.email || currentUser.email}
                  doctorId={role === "doctor" ? currentUser.uid : null}
                  doctorName={
                    userProfile?.fullName ||
                    currentUser.displayName ||
                    ""
                  }
                />

                {/* Profile Dropdown */}
                <div className="relative">

                  <button
                    type="button"
                    onClick={() =>
                      setProfileDropdownOpen((prev) => !prev)
                    }
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-left text-white hover:bg-white/15"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-300 font-bold text-rose-950">
                      {displayName.charAt(0).toUpperCase()}
                    </span>

                    <span className="hidden xl:block">
                      <span className="block text-xs font-bold">
                        {displayName}
                      </span>

                      <span className="block text-[10px] capitalize text-rose-200">
                        {role || "Patient"}
                      </span>
                    </span>

                    <ChevronDown className="h-3.5 w-3.5 text-rose-200" />
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-rose-100 bg-white p-2 text-rose-950 shadow-2xl">

                      <div className="border-b border-rose-100 px-3 py-2">
                        <p className="text-sm font-bold">
                          {displayName}
                        </p>

                        <p className="truncate text-xs text-rose-700">
                          {userProfile?.email || currentUser.email}
                        </p>
                      </div>

                      <Link
                        onClick={() => setProfileDropdownOpen(false)}
                        to={getDashboardPath()}
                        className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-rose-50"
                      >
                        Open my dashboard
                      </Link>

                      {role === "patient" && (
                        <Link
                          onClick={() => setProfileDropdownOpen(false)}
                          to="/patient/profile"
                          className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-rose-50"
                        >
                          Profile settings
                        </Link>
                      )}

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-rose-800 hover:bg-rose-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-xl border border-white/20 p-2 text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-rose-950 px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3">

              {links.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="cp-public-link"
                >
                  {item.label}
                </Link>
              ))}

              {!currentUser ? (
                <div className="flex gap-2 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="cp-nav-outline"
                  >
                    Sign In
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="cp-nav-primary"
                  >
                    Create Account
                  </Link>
                </div>
              ) : (
                <button
                  onClick={handleLogout}
                  className="mt-2 flex items-center gap-2 text-left font-semibold text-rose-200"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      {!hideHero && (
        <section className="cp-home-hero relative isolate flex min-h-[570px] items-center overflow-hidden">

          <img
            src={heroPoster}
            alt="CarePlus medical team"
            className="absolute inset-0 -z-30 h-full w-full object-cover"
          />

          {/* Burgundy Overlay */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-rose-950/65 via-rose-950/50 to-rose-950/10" />

          {/* Hero Content */}
          <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
            <div className="max-w-2xl">

              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-rose-950/55 px-4 py-2 text-xs font-bold tracking-wide text-amber-200 backdrop-blur">
                TRUSTED HEALTHCARE FOR YOU & YOUR FAMILY
              </span>

              <h1 className="mt-6 max-w-xl font-serif text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">
                Quality Care,
                <br />
                <span className="text-amber-300">
                  Anytime You Need It
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-rose-50 md:text-lg">
                Connect with experienced medical professionals, book
                appointments with ease, and keep your healthcare journey
                organised in one secure place.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/doctors" className="cp-hero-primary">
                  Find a Doctor <span aria-hidden="true">→</span>
                </Link>

                <Link to="/about" className="cp-hero-secondary">
                  Explore CarePlus
                </Link>
              </div>

              {/* Clinic Statistics */}
              <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/20 pt-6">
                {[
                  ["10+", "Medical specialists"],
                  ["20+", "Healthcare services"],
                  ["24/7", "Patient access"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="text-2xl font-bold text-white">
                      {value}
                    </p>

                    <p className="mt-1 text-xs text-rose-100">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>
      )}
    </>
  );
}
