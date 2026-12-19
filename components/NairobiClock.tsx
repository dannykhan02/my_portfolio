"use client";

import { useEffect, useState } from "react";

// Live Nairobi time, like the reference's "GMT 5:29 pm" in the top bar.
export default function NairobiClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 20_000);
    return () => window.clearInterval(id);
  }, []);
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Nairobi" });
  return (
    <span className="bar-muted">
      Nairobi{" "}
      {now ? <time dateTime={now.toISOString()}>{fmt.format(now).toLowerCase()}</time> : "--:--"}
    </span>
  );
}
