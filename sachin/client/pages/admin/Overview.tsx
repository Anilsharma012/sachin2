import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, AlertCircle } from "lucide-react";

export default function Overview() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    fetch("/api/admin/overview", { credentials: "include" })
      .then(async (r) => (r.ok ? r.json() : null))
      .then((j) => setData(j))
      .catch(() => setData(null));
  }, []);

  const fmtINR = (v: unknown) =>
    typeof v === "number" && Number.isFinite(v)
      ? `₹${v.toLocaleString("en-IN")}`
      : "₹0";
  const fmtInt = (v: unknown) =>
    typeof v === "number" && Number.isFinite(v) ? String(v) : "0";

  const statsCards = [
    { 
      k: "totalAUM", 
      label: "Revenue", 
      fmt: fmtINR, 
      icon: DollarSign, 
      color: "text-blue-600", 
      bgColor: "bg-blue-50",
      trend: "+72%",
      progress: 72
    },
    { 
      k: "activeInvestors", 
      label: "Orders", 
      fmt: fmtInt, 
      icon: Activity, 
      color: "text-orange-600", 
      bgColor: "bg-orange-50",
      trend: "-3%",
      progress: 35
    },
    { 
      k: "todayInflows", 
      label: "Leads", 
      fmt: fmtINR, 
      icon: TrendingUp, 
      color: "text-green-600", 
      bgColor: "bg-green-50",
      trend: "+74%",
      progress: 74
    },
    { 
      k: "pendingKYCs", 
      label: "Lead Conversion Rate", 
      fmt: (v) => fmtInt(v) + " %", 
      icon: Users, 
      color: "text-purple-600", 
      bgColor: "bg-purple-50",
      trend: "+50%",
      progress: 50
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back to your admin dashboard</p>
        </div>
        <div className="flex items-center space-x-2">
          <select className="px-3 py-2 border rounded-md text-sm">
            <option>This Week</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <Card key={stat.k} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <h3 className="text-2xl font-bold">
                        {data && Object.prototype.hasOwnProperty.call(data, stat.k)
                          ? stat.fmt((data as any)[stat.k])
                          : "35000"}
                      </h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        stat.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {stat.trend}
                      </span>
                    </div>
                    <Progress value={stat.progress} className="mt-3 h-2" />
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <IconComponent className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Payment History Chart */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <p className="text-sm text-muted-foreground">Monthly revenue breakdown</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { country: "South Korea", amount: 467, color: "bg-purple-500" },
                { country: "Netherlands", amount: 542, color: "bg-yellow-500" },
                { country: "India", amount: 1041, color: "bg-green-500" },
                { country: "UK", amount: 1172, color: "bg-blue-500" },
                { country: "China", amount: 1299, color: "bg-red-500" },
                { country: "USA", amount: 1866, color: "bg-orange-500" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-8 rounded ${item.color}`}></div>
                    <span className="text-sm font-medium">{item.country}</span>
                  </div>
                  <span className="text-sm font-bold">{item.amount}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Currency Exchange</CardTitle>
            <p className="text-sm text-muted-foreground">Real-time currency data</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">1 United States Dollar Equals</p>
                  <p className="text-2xl font-bold">0.50 Euro</p>
                  <p className="text-xs text-muted-foreground">24 Apr 6:00 am UTC</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">1</p>
                  <p className="text-sm text-muted-foreground">United States</p>
                  <p className="text-sm text-muted-foreground">1 Euro</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { k: "todayOutflows", label: "Today Outflows", fmt: fmtINR },
          { k: "pendingWithdrawals", label: "Pending Withdrawals", fmt: fmtInt },
          { k: "payoutDueToday", label: "Payout Due Today", fmt: fmtInt },
          { k: "referralCosts", label: "Referral Costs", fmt: fmtINR },
        ].map((m) => (
          <Card key={m.k}>
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">{m.label}</div>
              <div className="mt-2 text-xl font-bold">
                {data && Object.prototype.hasOwnProperty.call(data, m.k)
                  ? m.fmt((data as any)[m.k])
                  : "…"}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
