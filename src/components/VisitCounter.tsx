"use client";

import { useEffect, useState } from "react";
import { formatVisits, getVisits } from "@/lib/visits";

/**
 * Footer line with the public visitor count. The line keeps its height while empty, so the count fades in without
 * moving anything; if the count can't be loaded it stays empty.
 */
export default function VisitCounter() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    getVisits().then((n) => {
      if (active && n !== null) setVisits(n);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="footer-visits">
      {visits !== null && (
        <span className="footer-visits-count">
          <span className="footer-visits-mark" aria-hidden="true">✦</span>
          {formatVisits(visits)}
          <span className="footer-visits-mark" aria-hidden="true">✦</span>
        </span>
      )}
    </div>
  );
}
