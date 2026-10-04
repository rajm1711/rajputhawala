"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

const options = [
  { value: "", label: "Let’s discuss / Not sure yet" },
  { value: "Under $1,000", label: "Under $1,000" },
  { value: "$1,000–$3,000", label: "$1,000–$3,000" },
  { value: "$3,000–$5,000", label: "$3,000–$5,000" },
  { value: "$5,000+", label: "$5,000+" },
];

export default function BudgetSelect({ disabled }: { disabled: boolean }) {
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const search = useRef({ text: "", time: 0 });
  const expanded = open && !disabled;

  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [expanded]);

  function choose(index: number) {
    setSelected(index);
    setActive(index);
    setOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        setActive(expanded
          ? Math.max(0, Math.min(options.length - 1, active + (event.key === "ArrowDown" ? 1 : -1)))
          : selected);
        setOpen(true);
        break;
      case "Home":
      case "End":
        event.preventDefault();
        setActive(event.key === "Home" ? 0 : options.length - 1);
        setOpen(true);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (expanded) choose(active);
        else { setActive(selected); setOpen(true); }
        break;
      case "Escape":
        if (expanded) { event.preventDefault(); event.stopPropagation(); }
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          const now = Date.now();
          search.current.text = (now - search.current.time < 700 ? search.current.text : "") + event.key.toLowerCase();
          search.current.time = now;
          const index = options.findIndex(option => option.label.toLowerCase().startsWith(search.current.text));
          if (index >= 0) { setActive(index); setOpen(true); }
        }
    }
  }

  return (
    <div className="budget-select" ref={root} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <input type="hidden" name="budget" value={options[selected].value} disabled={disabled} />
      <button
        id="contact-budget"
        className="budget-select-trigger"
        type="button"
        role="combobox"
        aria-labelledby="contact-budget-label"
        aria-haspopup="listbox"
        aria-expanded={expanded}
        aria-controls="contact-budget-options"
        aria-activedescendant={expanded ? `budget-option-${active}` : undefined}
        disabled={disabled}
        onKeyDown={onKeyDown}
        onClick={() => { setActive(selected); setOpen(!expanded); }}
      >
        <span>{options[selected].label}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {expanded && (
        <ul id="contact-budget-options" className="budget-select-menu" role="listbox" aria-labelledby="contact-budget-label">
          {options.map((option, index) => (
            <li
              key={option.label}
              id={`budget-option-${index}`}
              role="option"
              aria-selected={selected === index}
              data-active={active === index}
              onPointerMove={() => setActive(index)}
              onPointerDown={event => event.preventDefault()}
              onClick={() => choose(index)}
            >
              <span>{option.label}</span>
              {selected === index && <Check size={16} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
