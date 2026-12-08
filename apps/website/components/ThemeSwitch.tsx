"use client";

import { useEffect, useSyncExternalStore } from "react";
import { themeStorageKey } from "@/lib/theme-script";

type Choice = "auto" | "light" | "dark";

function apply(choice: Choice) {
  const dark =
    choice === "dark" ||
    (choice === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.dataset.themeChoice = choice;
}

// The choice lives on <html> (data-theme-choice), set by the theme script
// before the page paints; the buttons read it from there.
function current(): Choice {
  const choice = document.documentElement.dataset.themeChoice;
  return choice === "light" || choice === "dark" ? choice : "auto";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-choice"] });
  return () => observer.disconnect();
}

/** Auto, Light or Dark, as three radio buttons. */
export function ThemeSwitch({
  labels,
}: {
  labels: { theme: string; auto: string; light: string; dark: string };
}) {
  const choice = useSyncExternalStore(subscribe, current, () => "auto" as Choice);

  // In Auto, follow the system when it changes.
  useEffect(() => {
    if (choice !== "auto") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => apply("auto");
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, [choice]);

  const choose = (next: Choice) => {
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      // Private browsing: the choice lasts for this page only.
    }
    apply(next);
  };

  const options: { value: Choice; label: string; icon: string }[] = [
    { value: "auto", label: labels.auto, icon: "◐" },
    { value: "light", label: labels.light, icon: "☀︎" },
    { value: "dark", label: labels.dark, icon: "☾" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={labels.theme}
      className="flex items-center rounded-full border border-line bg-surface-soft p-0.5"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={choice === option.value}
          aria-label={option.label}
          title={option.label}
          onClick={() => choose(option.value)}
          className={`flex h-7 w-7 items-center justify-center rounded-full text-sm transition-colors ${
            choice === option.value
              ? "bg-surface-raised text-ink shadow-sm"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          <span aria-hidden="true">{option.icon}</span>
        </button>
      ))}
    </div>
  );
}
