import React from "react";
import { MapPin, Star, Clock } from "lucide-react";
import { ImageWithFallback } from "@/shared/components/common";
import { useMe } from "@/features/auth/hooks/useMe";
import { useAuthStore } from "@/features/auth/store";

interface Court {
  id: string;
  name: string;
  location: string;
  pricePerHour: number;
  rating: number;
  reviews: number;
  available: string;
  img: string;
  tag: string;
  tagColor: string;
}

interface CourtCardProps {
  court: Court;
}

export const CourtCard: React.FC<CourtCardProps> = ({ court }) => {
  const { setLoginPromptOpen } = useAuthStore();
  const isGuest = useMe().data === null;

  const handleBooking = () => {
    // Chưa có API đặt sân: người đã đăng nhập chưa có hành động nào.
    if (isGuest) setLoginPromptOpen(true);
  };

  return (
    <div
      className="group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
      style={{ border: "1px solid color-mix(in srgb, var(--ink) 6%, transparent)", background: "var(--card)" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "200px" }}>
        <ImageWithFallback
          src={court.img}
          alt={court.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 50%, color-mix(in srgb, var(--ink) 40%, transparent))",
          }}
        />
        <span
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs"
          style={{ background: court.tagColor, color: court.tagColor === "var(--shuttle)" ? "var(--ink)" : "var(--background)", fontWeight: 700 }}
        >
          {court.tag}
        </span>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3
          style={{
            fontWeight: 700,
            fontSize: "1.05rem",
            color: "var(--foreground)",
            marginBottom: "6px",
          }}
        >
          {court.name}
        </h3>

        <div
          className="flex items-center gap-1 mb-2"
          style={{ color: "var(--muted-foreground)", fontSize: "0.85rem" }}
        >
          <MapPin size={13} />
          <span>{court.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <Star size={14} fill="var(--shuttle)" color="var(--shuttle)" />
            <span
              style={{
                fontWeight: 700,
                color: "var(--foreground)",
                fontSize: "0.9rem",
              }}
            >
              {court.rating}
            </span>
            <span style={{ color: "var(--muted-foreground)", fontSize: "0.8rem" }}>
              ({court.reviews})
            </span>
          </div>
          <div
            className="flex items-center gap-1"
            style={{ color: "var(--primary)", fontSize: "0.8rem" }}
          >
            <Clock size={13} />
            <span style={{ fontWeight: 600 }}>{court.available}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span
              style={{
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "var(--primary)",
              }}
            >
              {court.pricePerHour.toLocaleString()}đ/giờ
            </span>
          </div>
          <button
            onClick={handleBooking}
            className="px-5 py-2 rounded-full text-primary-foreground text-sm transition-all hover:shadow-lg hover:scale-105"
            style={{
              background: "var(--primary)",
              fontWeight: 600,
            }}
          >
            Đặt ngay
          </button>
        </div>
      </div>
    </div>
  );
};
