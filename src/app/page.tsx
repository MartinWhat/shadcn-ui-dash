import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCards } from "@/components/stats-cards"
import { RevenueChart } from "@/components/charts/revenue-chart"
import { TrafficChart } from "@/components/charts/traffic-chart"
import { RecentOrders } from "@/components/recent-orders"

export default function Home() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">概览</h1>
          <p className="text-muted-foreground">欢迎回来，这是您的业务概览</p>
        </div>

        <StatsCards />

        <div className="grid gap-4 lg:grid-cols-2">
          <RevenueChart />
          <TrafficChart />
        </div>

        <RecentOrders />
      </div>
    </DashboardLayout>
  )
}