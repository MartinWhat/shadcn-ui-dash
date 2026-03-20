"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  DollarSign, 
  Users, 
  ShoppingCart, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ReactNode
}

function StatCard({ title, value, change, trend, icon }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-1 mt-1">
          {trend === "up" ? (
            <ArrowUpRight className="h-4 w-4 text-emerald-500" />
          ) : (
            <ArrowDownRight className="h-4 w-4 text-red-500" />
          )}
          <span className={trend === "up" ? "text-emerald-500 text-sm" : "text-red-500 text-sm"}>
            {change}
          </span>
          <span className="text-muted-foreground text-sm">较上月</span>
        </div>
      </CardContent>
    </Card>
  )
}

export function StatsCards() {
  const stats = [
    {
      title: "总收入",
      value: "¥128,430",
      change: "+12.5%",
      trend: "up" as const,
      icon: <DollarSign className="h-4 w-4" />,
    },
    {
      title: "活跃用户",
      value: "2,350",
      change: "+8.2%",
      trend: "up" as const,
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "订单数量",
      value: "1,234",
      change: "-3.1%",
      trend: "down" as const,
      icon: <ShoppingCart className="h-4 w-4" />,
    },
    {
      title: "转化率",
      value: "3.2%",
      change: "+0.4%",
      trend: "up" as const,
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  )
}