"use client";

import { useEffect, useState } from "react";
import { formatLocalTime } from "@/lib/time";

export function LocalTime({ timezone }: { timezone?: string | null }) {
  const [value, setValue] = useState("Loading local time...");

  useEffect(() => {
    function tick() {
      setValue(formatLocalTime(timezone));
    }

    tick();
    const timer = window.setInterval(tick, 60_000);
    return () => window.clearInterval(timer);
  }, [timezone]);

  return <span>{value}</span>;
}
