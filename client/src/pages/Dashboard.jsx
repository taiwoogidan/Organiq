import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faSeedling,
  faHouse,
  faUsers,
  faLayerGroup,
  faBuilding,
  faGear,
  faBell,
  faArrowRight,
  faPlus,
  faBars,
  faXmark,
  faCircleCheck,
  faGraduationCap,
  faChartLine,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";

import { apiFetch } from "../api/apiFetch";

const navigation = [
  { label: "Overview", icon: faHouse, href: "#overview" },
  { label: "Trainees", icon: faUsers, href: "#trainees" },
  { label: "Trades", icon: faLayerGroup, href: "#trades" },
  { label: "Organization", icon: faBuilding, href: "#organization" },
];

const overviewCards = [
  {
    title: "Registered Trainees",
    value: "—",
    description: "Your enrolled participants",
    icon: faUsers,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Registered Trades",
    value: "—",
    description: "Your training categories",
    icon: faLayerGroup,
    color: "bg-purple-50 text-purple-700",
  },
  {
    title: "Organization",
    value: "Active workspace",
    description: "Manage your organization",
    icon: faBuilding,
    color: "bg-green-50 text-green-700",
  },
];

export default function Dashboard() {
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    const getProfile = async () => {
      try {
        const response = await apiFetch("/api/profile");

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Your session has expired. Please sign in again.");
          }

          throw new Error("Unable to load your organization profile.");
        }

        const data = await response.json();

        if (mounted) {
          setDisplayName(
            data.name || data.user?.name || data.fname || "Organization",
          );
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    getProfile();

    return () => {
      mounted = false;
    };
  }, []);

  const signOut = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SERVER}/api/auth/signout`,
        {
          method: "POST",
          credentials: "include",
        },
      );
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#F7F9F7] text-slate-800">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-7">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-white">
              <FontAwesomeIcon icon={faSeedling} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                organi<span className="text-green-700">q</span>
              </h1>
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-slate-400">
                Organization Portal
              </p>
            </div>
          </Link>

          <button onClick={closeMenu} className="text-slate-500 lg:hidden">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-5 py-8">
          <p className="mb-4 px-3 text-[10px] font-extrabold uppercase tracking-[2px] text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all ${
                  index === 0
                    ? "bg-green-50 text-green-800"
                    : "text-slate-500 hover:bg-slate-50 hover:text-green-700"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-4" />
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-10 rounded-2xl bg-[#F1F7F2] p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-700">
              <FontAwesomeIcon icon={faGraduationCap} />
            </div>

            <h3 className="mt-4 text-sm font-extrabold text-slate-900">
              Building Better Futures
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              Every participant you train is another opportunity created.
            </p>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-100 p-5">
          <Link
            to="/login"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600"
            onClick={signOut}
          >
            <FontAwesomeIcon icon={faArrowRightFromBracket} />
            Sign out
          </Link>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
        />
      )}

      {/* Main Content */}
      <main className="min-h-screen lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 lg:hidden"
            >
              <FontAwesomeIcon icon={faBars} />
            </button>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Organization Portal
              </p>
              <h2 className="text-lg font-extrabold text-slate-900">
                Dashboard
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 text-slate-500 hover:bg-slate-50"
            >
              <FontAwesomeIcon icon={faBell} />
            </button>

            <div className="hidden h-10 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-extrabold text-slate-800">
                  {loading ? "Loading..." : displayName || "Organization"}
                </p>
                <p className="text-xs text-slate-400">Organization account</p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-extrabold text-green-800">
                {displayName ? displayName.charAt(0).toUpperCase() : "O"}
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div
          id="overview"
          className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:px-10"
        >
          {/* Welcome */}
          <section className="relative overflow-hidden rounded-2xl bg-green-800 p-7 text-white shadow-lg shadow-green-900/10 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full border-[35px] border-white/5" />

            <div className="relative z-10 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[2px] text-green-200">
                Welcome to Organiq
              </p>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                Welcome back, {loading ? "..." : displayName || "Organization"}!
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-green-50 sm:text-base">
                Your organization is part of a movement towards practical skills
                development. Manage your trainees, organize your trades and keep
                your training activities on track.
              </p>

              <a
                href="#trainees"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-green-800 transition-all hover:-translate-y-0.5 hover:bg-green-50"
              >
                Explore Workspace
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>
          </section>

          {/* Error State */}
          {error && (
            <div className="mt-7 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-red-700">{error}</p>

              <Link
                to="/login"
                className="text-sm font-extrabold text-red-700 underline"
              >
                Sign in again
              </Link>
            </div>
          )}

          {/* Overview Cards */}
          <section className="mt-10">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold text-slate-900">
                Workspace Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                A quick look at your organization's workspace.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {overviewCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
                    >
                      <FontAwesomeIcon icon={card.icon} className="text-lg" />
                    </div>

                    <FontAwesomeIcon
                      icon={faChartLine}
                      className="text-slate-200"
                    />
                  </div>

                  <p className="mt-6 text-sm font-semibold text-slate-500">
                    {card.title}
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
                    {card.value}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Actions */}
          <section className="mt-12">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold text-slate-900">
                Quick Actions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage your organization's training activities.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div
                id="trainees"
                className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <FontAwesomeIcon icon={faUsers} className="text-xl" />
                  </div>
                  <span className="text-xs font-bold text-slate-300">
                    PARTICIPANTS
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                  Manage Your Trainees
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Register new participants, update their information and keep
                  your trainee records organized.
                </p>

                <Link
                  to="/organization/trainees"
                  className="mt-6 inline-flex items-center gap-3 text-sm font-extrabold text-green-700 hover:text-green-900"
                >
                  Manage Trainees
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>

              <div
                id="trades"
                className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                    <FontAwesomeIcon icon={faLayerGroup} className="text-xl" />
                  </div>
                  <span className="text-xs font-bold text-slate-300">
                    TRAINING
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                  Register Your Trades
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Select the vocational trades your organization intends to
                  offer for the upcoming training program.
                </p>

                <Link
                  to="/organization/trades"
                  className="mt-6 inline-flex items-center gap-3 text-sm font-extrabold text-green-700 hover:text-green-900"
                >
                  Explore Trades
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </div>
          </section>

          {/* Organization Information */}
          <section
            id="organization"
            className="mt-8 rounded-2xl border border-slate-100 bg-white p-7 shadow-sm sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <FontAwesomeIcon icon={faBuilding} className="text-xl" />
                </div>

                <div>
                  <h3 className="font-extrabold text-slate-900">
                    Your Organization
                  </h3>

                  <p className="mt-2 max-w-xl text-sm leading-7 text-slate-500">
                    Keep your organization's information accurate and up to
                    date.
                  </p>
                </div>
              </div>

              <Link
                to="/organization/settings"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition-colors hover:border-green-600 hover:text-green-700"
              >
                <FontAwesomeIcon icon={faGear} />
                Organization Settings
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-12 border-t border-slate-200 py-7 text-center">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Organiq. All rights reserved.
            </p>

            <p className="mt-2 text-xs font-medium text-slate-500">
              Empowering Skills. Building Futures.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
