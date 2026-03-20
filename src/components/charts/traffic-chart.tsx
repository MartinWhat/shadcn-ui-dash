"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from "recharts"

const chartData = [
  { day: "周一", visitors: 2400, pageViews: 4000 },
  { day: "周二", visitors: 1398, pageViews: 3000 },
  { day: "周三", visitors: 3800, pageViews: 5200 },
  { day: "周四", visitors: 3908, pageViews: 5800 },
  { day: "周五", visitors: 4800, pageViews: 7100 },
  { day: "周六", visitors: 3800, pageViews: 5500 },
  { day: "周日", visitors: 4300, pageViews: 6200 },
]

const chartConfig = {
  visitors: {
    label: "访客",
    color: "#374151",
  },
  pageViews: {
    label: "页面浏览",
    color: "#9ca3af",
  },
} satisfies ChartConfig

export function TrafficChart({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>流量统计</CardTitle>
        <CardDescription>本周访客与页面浏览量</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="day"
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                className="text-xs fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="visitors"
                stroke="#374151"
                strokeWidth={2}
                dot={{ fill: "#374151", strokeWidth: 0, r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="pageViews"
                stroke="#9ca3af"
                strokeWidth={2}
                dot={{ fill: "#9ca3af", strokeWidth: 0, r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}