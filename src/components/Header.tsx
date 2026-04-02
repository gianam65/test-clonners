"use client";

import { useState, useEffect } from "react";

function formatTime(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const hh = hours.toString().padStart(2, "0");
  return `${hh}:${minutes}:${seconds} ${ampm}`;
}

function DotsGrid() {
  return (
    <div className="grid grid-cols-3 gap-1">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="h-1 w-1 rounded-full bg-white" />
      ))}
    </div>
  );
}

export function Header() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setTime(formatTime(new Date()));
    const interval = setInterval(() => {
      setTime(formatTime(new Date()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className="fixed top-3 right-10 z-50 flex items-center gap-8"
    >
      <div className="flex flex-col text-white">
        <span className="text-[16px] font-semibold leading-tight">Base on</span>
        <span className="text-[16px] font-normal leading-tight">United Kingdom</span>
      </div>

      <div className="flex flex-col text-white">
        <span className="text-[16px] font-semibold leading-tight">Currently</span>
        <span className="text-[16px] font-normal leading-tight">{time}</span>
      </div>

      <DotsGrid />
    </header>
  );
}
