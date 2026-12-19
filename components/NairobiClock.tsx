"use client";

import { useEffect, useState } from "react";

// Live Nairobi time, like the reference's "GMT 5:29 pm" in the top bar.
export default function NairobiClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Africa/Nairobi",
    });
    const update = () => setTime(fmt.format(new Date()).replace(/\s?(am|pm)$/i, " $1").toLowerCase());
    update();
    const id = window.setInterval(update, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="bar-muted">Nairobi {time ?? "--:--"}</span>;
}
