import { BRAND } from "../lib/brand";
import { Mark } from "./Seal";

export function Logo({ onDark = false, size = 44 }: { onDark?: boolean; size?: number }) {
  return (
    <span className="logo">
      <Mark size={size} dark={!onDark} />
      <span className="logo-word" style={{ color: onDark ? "#fbfaf7" : "#111" }}>
        {BRAND.first}<span className="serif-i" style={{ color: onDark ? "var(--gold)" : "var(--ink)" }}>{BRAND.second}</span>
      </span>
    </span>
  );
}
