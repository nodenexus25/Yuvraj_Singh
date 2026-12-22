"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export function Studio() {
  return (
    // Covers the site chrome from the root layout so the Studio gets the whole window.
    <div className="fixed inset-0 z-[100] bg-white">
      <NextStudio config={config} />
    </div>
  );
}
