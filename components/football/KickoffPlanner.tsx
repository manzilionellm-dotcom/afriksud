"use client";

import { useMemo, useState } from "react";
import styles from "./football.module.css";

const ZONES = [
  ["Africa/Johannesburg", "South Africa"],
  ["Europe/London", "London / United Kingdom"],
  ["Europe/Dublin", "Dublin / Ireland"],
  ["Australia/Sydney", "Sydney / Melbourne"],
  ["Australia/Brisbane", "Brisbane"],
  ["Australia/Adelaide", "Adelaide"],
  ["Australia/Perth", "Perth"],
  ["Pacific/Auckland", "New Zealand"],
  ["America/New_York", "New York / Toronto"],
  ["America/Chicago", "Chicago"],
  ["America/Denver", "Denver"],
  ["America/Los_Angeles", "Los Angeles / Vancouver"],
  ["Europe/Paris", "Paris / France"],
  ["Europe/Brussels", "Brussels / Belgium"],
  ["Europe/Berlin", "Berlin"],
  ["Europe/Amsterdam", "Amsterdam"],
  ["Europe/Stockholm", "Stockholm"],
  ["Europe/Lisbon", "Lisbon"],
  ["Europe/Madrid", "Madrid"],
  ["Europe/Zurich", "Zurich"],
  ["Asia/Dubai", "Dubai / UAE"],
  ["Asia/Qatar", "Qatar"],
  ["Asia/Riyadh", "Saudi Arabia"],
  ["Asia/Singapore", "Singapore"],
  ["Asia/Bangkok", "Thailand"],
  ["Indian/Mauritius", "Mauritius"],
  ["Africa/Lagos", "Nigeria"],
  ["Africa/Accra", "Ghana"],
  ["Africa/Nairobi", "Kenya"],
  ["Africa/Windhoek", "Namibia"],
  ["Africa/Harare", "Zimbabwe"],
];

export function KickoffPlanner({ initialZone = "" }: { initialZone?: string }) {
  const [kickoff, setKickoff] = useState("");
  const [zone, setZone] = useState(ZONES.some(([value]) => value === initialZone) ? initialZone : "");
  const result = useMemo(() => {
    if (!kickoff || !zone) return "";
    // The input is explicitly a South African kickoff, UTC+02:00.
    // Intl applies the destination's date-specific daylight-saving rules.
    const instant = new Date(kickoff + "+02:00");
    if (Number.isNaN(instant.getTime())) return "Enter a valid date and time.";
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: zone, weekday: "long", year: "numeric", month: "long",
      day: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short",
    }).format(instant);
  }, [kickoff, zone]);

  return (
    <section id="kickoff-planner" className={styles.planner} aria-labelledby="kickoff-title">
      <h2 id="kickoff-title">Convert a South African kickoff time</h2>
      <p>Enter the date and SAST time from the official fixture listing. This calculator converts the time; it does not supply or confirm fixtures.</p>
      <div className={styles.controls}>
        <label>Kickoff in South Africa (SAST)
          <input type="datetime-local" value={kickoff} onChange={(event) => setKickoff(event.target.value)} />
        </label>
        <label>Where you will watch
          <select value={zone} onChange={(event) => setZone(event.target.value)}>
            <option value="">Choose your city or time zone</option>
            {ZONES.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <output className={styles.timeResult} aria-live="polite">
        {result || "Choose the match date, SAST time and destination to see your local kickoff."}
      </output>
      <p className={styles.small}>The date matters: daylight saving can change the difference. Check your broadcaster’s schedule again if the fixture is moved.</p>
    </section>
  );
}
