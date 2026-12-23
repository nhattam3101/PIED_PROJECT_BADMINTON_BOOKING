import { useNavigate } from "react-router";
import { Users, Building2, TrendingUp, Flag } from "lucide-react";
import {
  ADMIN_STATS,
  VISITOR_DATA,
  SYSTEM_REPORTS,
  CASH_FLOW,
} from "../data/mockData";
import { useAdminDashboard } from "../hooks/useAdminDashboard";
import { StatCard } from "../components/StatCard";
import { DashboardAlerts } from "../components/DashboardAlerts";
import { VisitorChart } from "../components/VisitorChart";
import { SystemReportsList } from "../components/SystemReportsList";
import { CashFlowTable } from "../components/CashFlowTable";

export function AdminDashboard() {
  const navigate = useNavigate();
  const { pendingCourts, pendingPayouts, highPriorityReports, pendingReports } =
    useAdminDashboard();

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 800, fontSize: "1.4rem", color: "var(--foreground)" }}>
          Admin Dashboard 🛡️
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.85rem" }}>
          Tổng quan hệ thống SmashBook
        </p>
      </div>

      {/* Alerts */}
      <DashboardAlerts
        highPriorityReports={highPriorityReports}
        pendingCourts={pendingCourts}
        pendingPayouts={pendingPayouts}
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Tổng Users"
          value={ADMIN_STATS.totalUsers.toLocaleString()}
          icon={<Users size={18} style={{ color: "var(--primary)" }} />}
          color="var(--primary)"
          sub={`${ADMIN_STATS.totalOwners} chủ sân`}
          onClick={() => navigate("/admin/users")}
        />
        <StatCard
          label="Sân đang hoạt động"
          value={ADMIN_STATS.totalCourts}
          icon={<Building2 size={18} style={{ color: "var(--primary)" }} />}
          color="var(--primary)"
          sub={`${pendingCourts.length} chờ duyệt`}
          onClick={() => navigate("/admin/products")}
        />
        <StatCard
          label="Doanh thu tháng"
          value={`${(ADMIN_STATS.revenueThisMonth / 1000000000).toFixed(2)}B đ`}
          icon={<TrendingUp size={18} style={{ color: "var(--warning)" }} />}
          color="var(--warning)"
          sub={`${ADMIN_STATS.totalBookingsToday} lượt hôm nay`}
          onClick={() => navigate("/admin/cashflow")}
        />
        <StatCard
          label="Báo cáo chờ xử lý"
          value={pendingReports.length}
          icon={<Flag size={18} style={{ color: "var(--destructive)" }} />}
          color="var(--destructive)"
          sub="Cần xử lý khẩn"
          onClick={() => navigate("/admin/products")}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Visitor chart */}
        <VisitorChart
          data={VISITOR_DATA}
          visitorsToday={ADMIN_STATS.visitorsToday}
          visitorsThisWeek={ADMIN_STATS.visitorsThisWeek}
        />

        {/* Reports */}
        <SystemReportsList reports={SYSTEM_REPORTS} />
      </div>

      {/* Recent cash flow */}
      <CashFlowTable cashFlows={CASH_FLOW} />
    </div>
  );
}
