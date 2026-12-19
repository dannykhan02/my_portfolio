"use client";

import { useEffect, useState } from "react";

export default function NairobiClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Nairobi",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span>
      Nairobi <strong>{time ?? "--:--"}</strong>
    </span>
  );
}
