"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";

export default function WhatsAppFloat() {
  return (
    <a
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-ink bg-ink px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-paper shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-transform hover:-translate-y-0.5 hover:bg-surface hover:text-ink"
    >
      <MessageCircle className="h-4 w-4" strokeWidth={2} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
