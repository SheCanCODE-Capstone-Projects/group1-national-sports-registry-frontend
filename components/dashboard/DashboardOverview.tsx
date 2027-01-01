
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  MapPin,
  Users,
  UserRoundCheck,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";

const records = [
  { district: "Gasabo", sport: "Football", gender: "Male", age: "Adult", athletes: 1840, clubs: 28, licences: 1560 },
  { district: "Gasabo", sport: "Basketball", gender: "Female", age: "Youth", athletes: 620, clubs: 12, licences: 510 },
  { district: "Kicukiro", sport: "Football", gender: "Female", age: "Adult", athletes: 1120, clubs: 19, licences: 980 },
  { district: "Kicukiro", sport: "Volleyball", gender: "Male", age: "Youth", athletes: 780, clubs: 14, licences: 650 },
  { district: "Nyarugenge", sport: "Football", gender: "Male", age: "Youth", athletes: 960, clubs: 16, licences: 820 },
  { district: "Nyarugenge", sport: "Basketball", gender: "Male", age: "Adult", athletes: 540, clubs: 10, licences: 470 },
  { district: "Musanze", sport: "Volleyball", gender: "Female", age: "Adult", athletes: 680, clubs: 13, licences: 570 },
  { district: "Musanze", sport: "Football", gender: "Male", age: "Adult", athletes: 1320, clubs: 21, licences: 1120 },
  { district: "Huye", sport: "Basketball", gender: "Female", age: "Adult", athletes: 590, clubs: 11, licences: 490 },
  { district: "Huye", sport: "Football", gender: "Male", age: "Youth", athletes: 890, clubs: 15, licences: 750 },
  { district: "Rubavu", sport: "Volleyball", gender: "Male", age: "Adult", athletes: 720, clubs: 12, licences: 610 },
  { district: "Rubavu", sport: "Football", gender: "Female", age: "Youth", athletes: 850, clubs: 14, licences: 710 },
];

const registrationTrend = [
  { month: "Jul", value: 420 },
  { month: "Aug", value: 560 },
  { month: "Sep", value: 490 },
  { month: "Oct", value: 720 },
  { month: "Nov", value: 650 },
  { month: "Dec", value: 890 },
];

const activities = [
  {
    title: "New athlete registrations",
    description: "New athlete profiles submitted for federation review",
    time: "Today · 09:42",
    icon: UserRoundPlus,
    color: "text-blue-700 bg-blue-50",
  },
  {
    title: "Federation record updated",
    description: "A federation profile was updated",
    time: "Today · 08:15",
    icon: Building2,
    color: "text-emerald-700 bg-emerald-50",
  },
  {
    title: "Licences approved",
    description: "Sport-season licences approved by registrars",
    time: "Yesterday · 16:30",
    icon: ClipboardCheck,
    color: "text-amber-700 bg-amber-50",
  },
];

const federations = [
  { name: "Rwanda Football Federation", code: "FERWAFA", athletes: "4,820", status: "Active" },
  { name: "Rwanda Basketball Federation", code: "FERWABA", athletes: "1,760", status: "Active" },
  { name: "Rwanda Volleyball Federation", code: "FRVB", athletes: "1,430", status: "Active" },
];

const districts = ["All districts", "Gasabo", "Kicukiro", "Nyarugenge", "Musanze", "Huye", "Rubavu"];
const sports = ["All sports", "Football", "Basketball", "Volleyball"];
const genders = ["All genders", "Male", "Female"];
const ageGroups = ["All age groups", "Youth", "Adult"];

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
        {label}
      </span>
      <span className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 w-full appearance-none rounded-lg border border-[var(--border)] bg-white px-3 pr-8 text-xs font-medium text-[var(--navy-900)] outline-none transition focus:border-[var(--blue-600)]"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
        />
      </span>
    </label>
  );
}

function StatCard({
  title,
  value,
  note,
  icon: Icon,
  iconClass,
  trend,
}: {
  title: string;
  value: string;
  note: string;
  icon: React.ElementType;
  iconClass: string;
  trend: string;
}) {
  return (
    <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[var(--muted)]">{title}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-[var(--navy-950)] sm:text-[28px]">
            {value}
          </p>
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
          <Icon size={19} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5 border-t border-[var(--border)] pt-3">
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
          <ArrowUpRight size={13} />
          {trend}
        </span>
        <span className="text-[11px] text-[var(--muted)]">{note}</span>
      </div>
    </article>
  );
}

export default function DashboardOverview() {
  const [district, setDistrict] = useState("All districts");
  const [sport, setSport] = useState("All sports");
  const [gender, setGender] = useState("All genders");
  const [ageGroup, setAgeGroup] = useState("All age groups");

  const filteredRecords = useMemo(
    () =>
      records.filter(
        (record) =>
          (district === "All districts" || record.district === district) &&
          (sport === "All sports" || record.sport === sport) &&
          (gender === "All genders" || record.gender === gender) &&
          (ageGroup === "All age groups" || record.age === ageGroup),
      ),
    [district, sport, gender, ageGroup],
  );

  const totals = useMemo(
    () =>
      filteredRecords.reduce(
        (result, record) => ({
          athletes: result.athletes + record.athletes,
          clubs: result.clubs + record.clubs,
          licences: result.licences + record.licences,
        }),
        { athletes: 0, clubs: 0, licences: 0 },
      ),
    [filteredRecords],
  );

  const genderTotals = useMemo(
    () =>
      ["Male", "Female"].map((name) => ({
        name,
        value: filteredRecords
          .filter((record) => record.gender === name)
          .reduce((sum, record) => sum + record.athletes, 0),
      })),
    [filteredRecords],
  );

  const sportTotals = useMemo(
    () =>
      sports.slice(1).map((name) => ({
        name,
        value: filteredRecords
          .filter((record) => record.sport === name)
          .reduce((sum, record) => sum + record.athletes, 0),
      })),
    [filteredRecords],
  );

  const maxSport = Math.max(...sportTotals.map((item) => item.value), 1);
  const maxGender = Math.max(...genderTotals.map((item) => item.value), 1);

  const resetFilters = () => {
    setDistrict("All districts");
    setSport("All sports");
    setGender("All genders");
    setAgeGroup("All age groups");
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--blue-700)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--green-700)]" />
            Ministry administration
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--navy-950)] sm:text-[30px]">
            National overview
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[var(--muted)]">
            Monitor athlete registration, sports participation and federation activity across Rwanda.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-medium text-[var(--navy-800)] sm:self-auto">
          <CalendarDays size={15} className="text-[var(--blue-700)]" />
          <span>2026 · Demonstration period</span>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
        <Activity size={15} />
        <span className="font-semibold">Demonstration data</span>
        <span className="text-amber-800">
          These figures are sample records for interface testing, not official national statistics.
        </span>
      </div>

      <section className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-sm shadow-slate-200/30 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[var(--navy-950)]">Filter national records</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">Choose criteria to update the overview.</p>
          </div>
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-[var(--blue-700)] hover:underline"
          >
            Reset filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <FilterSelect label="District" value={district} options={districts} onChange={setDistrict} />
          <FilterSelect label="Sport" value={sport} options={sports} onChange={setSport} />
          <FilterSelect label="Gender" value={gender} options={genders} onChange={setGender} />
          <FilterSelect label="Age group" value={ageGroup} options={ageGroups} onChange={setAgeGroup} />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Registered athletes"
          value={totals.athletes.toLocaleString()}
          note="Profiles in selected records"
          trend="+8.4%"
          icon={Users}
          iconClass="bg-blue-50 text-blue-700"
        />
        <StatCard
          title="Registered clubs"
          value={totals.clubs.toLocaleString()}
          note="Clubs in selected records"
          trend="+4.2%"
          icon={Building2}
          iconClass="bg-emerald-50 text-emerald-700"
        />
        <StatCard
          title="Active sport licences"
          value={totals.licences.toLocaleString()}
          note="Sport-season records"
          trend="+6.1%"
          icon={UserRoundCheck}
          iconClass="bg-amber-50 text-amber-700"
        />
        <StatCard
          title="Registered federations"
          value="12"
          note="Sample national directory"
          trend="Directory"
          icon={UsersRound}
          iconClass="bg-violet-50 text-violet-700"
        />
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[var(--navy-950)]">Registration activity</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Illustrative monthly registration trend</p>
            </div>
            <span className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[10px] font-semibold text-blue-700">
              Jul – Dec 2026
            </span>
          </div>

          <div className="mt-7 flex h-48 items-end gap-3 border-b border-l border-[var(--border)] px-2 pb-2 sm:gap-5">
            {registrationTrend.map((item) => {
              const height = (item.value / 1000) * 100;
              return (
                <div key={item.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-[10px] font-semibold text-[var(--muted)]">{item.value}</span>
                  <div
                    className="w-full max-w-12 rounded-t-md bg-[#3474c8] transition-all hover:bg-[#2459a6]"
                    style={{ height: `${height}%` }}
                    title={`${item.value} sample registrations`}
                  />
                  <span className="text-[10px] text-[var(--muted)]">{item.month}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[10px] text-[var(--muted)]">
            Sample trend data. This chart is not affected by the filters above.
          </p>
        </article>

        <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30">
          <h2 className="text-sm font-bold text-[var(--navy-950)]">Athletes by gender</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">Based on selected records</p>

          <div className="mt-7 space-y-6">
            {genderTotals.map((item, index) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--navy-800)]">{item.name}</span>
                  <span className="text-xs font-bold text-[var(--navy-950)]">
                    {item.value.toLocaleString()}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${index === 0 ? "bg-[#3474c8]" : "bg-[#e6b83f]"}`}
                    style={{ width: `${(item.value / maxGender) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg bg-slate-50 p-3">
            <p className="text-[10px] text-[var(--muted)]">Total athletes in current selection</p>
            <p className="mt-1 text-lg font-bold text-[var(--navy-950)]">
              {totals.athletes.toLocaleString()}
            </p>
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[var(--navy-950)]">Participation by sport</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Athlete profiles in selected records</p>
            </div>
            <Activity size={18} className="text-[var(--blue-700)]" />
          </div>

          <div className="mt-6 space-y-5">
            {sportTotals.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--navy-800)]">{item.name}</span>
                  <span className="text-xs font-bold text-[var(--navy-950)]">
                    {item.value.toLocaleString()}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#3474c8]"
                    style={{ width: `${(item.value / maxSport) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[var(--navy-950)]">District coverage</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Athlete records by district</p>
            </div>
            <MapPin size={18} className="text-[var(--blue-700)]" />
          </div>

          <div className="mt-5 space-y-3">
            {districts.slice(1).map((name) => {
              const count = filteredRecords
                .filter((record) => record.district === name)
                .reduce((sum, record) => sum + record.athletes, 0);

              return (
                <div key={name} className="flex items-center justify-between gap-3">
                  <span className="w-24 text-xs font-medium text-[var(--navy-800)]">{name}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#23845b]"
                      style={{ width: `${totals.athletes ? (count / totals.athletes) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-[11px] font-semibold tabular-nums text-[var(--navy-800)]">
                    {count.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[var(--navy-950)]">Federation directory</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Sample federation records</p>
            </div>
            <Building2 size={18} className="text-[var(--blue-700)]" />
          </div>

          <div className="mt-4 divide-y divide-[var(--border)]">
            {federations.map((federation) => (
              <div key={federation.code} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--navy-900)]">{federation.name}</p>
                  <p className="mt-1 text-[10px] text-[var(--muted)]">{federation.code}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                    {federation.status}
                  </span>
                  <p className="mt-2 text-[10px] text-[var(--muted)]">{federation.athletes} athletes</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm shadow-slate-200/30">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[var(--navy-950)]">Recent activity</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">Illustrative administrative events</p>
            </div>
            <Activity size={18} className="text-[var(--blue-700)]" />
          </div>

          <div className="mt-4 space-y-4">
            {activities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.title} className="flex gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${activity.color}`}>
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[var(--navy-900)]">{activity.title}</p>
                    <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">{activity.description}</p>
                    <p className="mt-1 text-[10px] text-[var(--muted)]">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <p className="text-center text-[10px] text-[var(--muted)]">
        Rwanda National Sports Registry · Ministry administration · Demonstration interface
      </p>
    </div>
  );
}
