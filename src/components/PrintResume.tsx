"use client";
import { Printer } from "lucide-react";
export default function PrintResume() {
  return (
    <button
      type="button"
      className="button button-secondary print-hide"
      onClick={() => window.print()}
    >
      Print / save résumé <Printer size={16} aria-hidden="true" />
    </button>
  );
}
