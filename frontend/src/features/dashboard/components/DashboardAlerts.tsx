import { useNavigate } from "react-router";
import { AlertTriangle, Clock, Bell } from "lucide-react";
import type { SystemReport, PendingCourt, CashFlow } from "../types";
import { Button } from "@/shared/components/ui/button";

interface DashboardAlertsProps {
  highPriorityReports: SystemReport[];
  pendingCourts: PendingCourt[];
  pendingPayouts: CashFlow[];
}

export function DashboardAlerts({ highPriorityReports, pendingCourts, pendingPayouts }: DashboardAlertsProps) {
  const navigate = useNavigate();

  const hasAlerts = highPriorityReports.length > 0 || pendingCourts.length > 0 || pendingPayouts.length > 0;

  if (!hasAlerts) return null;

  return (
    <div className="flex flex-col gap-2 mb-6">
      {highPriorityReports.map((r) => (
        <div 
          key={r.id} 
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{ background: "color-mix(in srgb, var(--destructive) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--destructive) 30%, transparent)" }}
        >
          <AlertTriangle size={16} style={{ color: "var(--destructive)", flexShrink: 0 }} />
          <p style={{ fontSize: "0.82rem", color: "var(--destructive)", flex: 1 }}>
            🚨 <strong>Báo cáo khẩn:</strong> {r.courtName} — {r.description.slice(0, 60)}...
          </p>
          <Button 
            variant="link"
            onClick={() => navigate("/admin/products")} 
            className="text-xs font-bold p-0 h-auto hover:no-underline" 
            style={{ color: "var(--destructive)" }}
          >
            Xem →
          </Button>
        </div>
      ))}

      {pendingCourts.length > 0 && (
        <div 
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{ background: "color-mix(in srgb, var(--warning) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--warning) 30%, transparent)" }}
        >
          <Clock size={16} style={{ color: "var(--warning)", flexShrink: 0 }} />
          <p style={{ fontSize: "0.82rem", color: "var(--warning)", flex: 1 }}>
            ⏳ Có <strong>{pendingCourts.length} sân đang chờ duyệt</strong>
          </p>
          <Button 
            variant="link"
            onClick={() => navigate("/admin/products")} 
            className="text-xs font-bold p-0 h-auto hover:no-underline" 
            style={{ color: "var(--warning)" }}
          >
            Duyệt ngay →
          </Button>
        </div>
      )}

      {pendingPayouts.length > 0 && (
        <div 
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{ background: "var(--secondary)", border: "1px solid color-mix(in srgb, var(--primary) 30%, transparent)" }}
        >
          <Bell size={16} style={{ color: "var(--primary)", flexShrink: 0 }} />
          <p style={{ fontSize: "0.82rem", color: "var(--primary)", flex: 1 }}>
            💸 Có <strong>{pendingPayouts.length} payout chờ xử lý</strong> cho owner
          </p>
          <Button 
            variant="link"
            onClick={() => navigate("/admin/cashflow")} 
            className="text-xs font-bold p-0 h-auto hover:no-underline" 
            style={{ color: "var(--primary)" }}
          >
            Xử lý →
          </Button>
        </div>
      )}
    </div>
  );
}
