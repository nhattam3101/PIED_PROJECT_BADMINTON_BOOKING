import React from "react";

interface SectionHeaderProps {
  badge: string;
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  centered = true,
}) => {
  return (
    <div className={`${centered ? "text-center" : "text-left"} mb-16`}>
      <div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
        style={{
          background: "color-mix(in srgb, var(--primary) 10%, transparent)",
          border: "1px solid color-mix(in srgb, var(--primary) 20%, transparent)",
        }}
      >
        <span
          style={{ color: "var(--primary)", fontWeight: 600, fontSize: "0.85rem" }}
        >
          {badge}
        </span>
      </div>
      <h2
        style={{
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
          fontWeight: 800,
          color: "var(--foreground)",
          lineHeight: 1.3,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            color: "var(--muted-foreground)",
            marginTop: "12px",
            fontSize: "1.05rem",
            maxWidth: centered ? "520px" : "100%",
            margin: centered ? "12px auto 0" : "12px 0 0",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
