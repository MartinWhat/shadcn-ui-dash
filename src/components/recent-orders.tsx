"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Order {
  id: string
  customer: string
  email: string
  amount: string
  status: "completed" | "pending" | "processing"
  date: string
}

const orders: Order[] = [
  {
    id: "ORD-001",
    customer: "张三",
    email: "zhangsan@example.com",
    amount: "¥1,250.00",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    customer: "李四",
    email: "lisi@example.com",
    amount: "¥3,500.00",
    status: "processing",
    date: "2024-01-15",
  },
  {
    id: "ORD-003",
    customer: "王五",
    email: "wangwu@example.com",
    amount: "¥890.00",
    status: "pending",
    date: "2024-01-14",
  },
  {
    id: "ORD-004",
    customer: "赵六",
    email: "zhaoliu@example.com",
    amount: "¥2,100.00",
    status: "completed",
    date: "2024-01-14",
  },
  {
    id: "ORD-005",
    customer: "钱七",
    email: "qianqi@example.com",
    amount: "¥450.00",
    status: "completed",
    date: "2024-01-13",
  },
]

const statusMap = {
  completed: { label: "已完成", variant: "default" as const },
  processing: { label: "处理中", variant: "secondary" as const },
  pending: { label: "待处理", variant: "outline" as const },
}

export function RecentOrders({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>最近订单</CardTitle>
        <CardDescription>最近的订单列表</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center gap-4">
              <Avatar className="h-9 w-9">
                <AvatarFallback>
                  {order.customer.slice(0, 1)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{order.customer}</p>
                <p className="text-sm text-muted-foreground">{order.email}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="text-sm font-medium">{order.amount}</p>
                <Badge variant={statusMap[order.status].variant}>
                  {statusMap[order.status].label}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}