"use client";
// components/AnnouncementBar.tsx — sabse upar ki patli strip, messages ghoomte rehte hain
import { useEffect, useState } from "react";
import { announcements } from "@/lib/site";

export default function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % announcements.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-gold text-maroon-dark">
      <p
        key={i}
        aria-live="polite"
        className="animate-fade-in-up mx-auto max-w-7xl px-4 py-2 text-center text-[0.72rem] tracking-[0.18em] uppercase"
      >
        {announcements[i]}
      </p>
    </div>
  );
}
