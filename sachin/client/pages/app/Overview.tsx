import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Wallet, Calendar, AlertCircle, Copy, Share } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export default function Overview() {
  const [data, setData] = useState<any>(null);
  const { user } = useAuth();
  
  useEffect(() => {
    fetch("/api/app/overview", { credentials: "include" })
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
  const fmtDate = (v: unknown) => (v ? new Date(v as any).toDateString() : "—");

  const copyReferralLink = () => {
    const referralLink = `${window.location.origin}/signup?ref=${user?.referral?.code}`;
    navigator.clipboard.writeText(referralLink);
    toast.success("Referral link copied to clipboard!");
  };

  const shareReferralLink = () => {
    const referralLink = `${window.location.origin}/signup?ref=${user?.referral?.code}`;
    if (navigator.share) {
      navigator.share({
        title: 'Join Vyomkesh Industries',
        text: 'Start investing with Vyomkesh Industries and earn great returns!',
        url: referralLink,
      });
    } else {
      copyReferralLink();
    }
  };

  const statsCards = [
    { 
      k: "totalInvested", 
      label: "Total Invested", 
      fmt: fmtINR, 
      icon: Wallet, 
      color: "text-blue-600", 
      bgColor: "bg-blue-50"
    },
    { 
      k: "currentEarnings", 
      label: "Current Earnings", 
      fmt: fmtINR, 
      icon: TrendingUp, 
      color: "text-green-600", 
      bgColor: "bg-green-50"
    },
    { 
      k: "nextPayoutDate", 
      label: "Next Payout Date", 
      fmt: fmtDate, 
      icon: Calendar, 
      color: "text-orange-600", 
      bgColor: "bg-orange-50"
    },
    { 
      k: "pendingWithdrawals", 
      label: "Pending Withdrawals", 
      fmt: fmtInt, 
      icon: AlertCircle, 
      color: "text-red-600", 
      bgColor: "bg-red-50"
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name || 'User'}!</h1>
          <p className="text-muted-foreground">Here's your investment overview</p>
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
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-2">
                      {data && Object.prototype.hasOwnProperty.call(data, stat.k)
                        ? stat.fmt((data as any)[stat.k])
                        : "…"}
                    </h3>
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

      {/* Referral Section */}
      {user?.referral?.code && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Share className="h-5 w-5" />
              <span>Your Referral Program</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Your Referral Code</p>
                <div className="flex items-center space-x-2">
                  <code className="px-3 py-2 bg-gray-100 rounded-md font-mono text-lg font-bold">
                    {user.referral.code}
                  </code>
                  <Button onClick={copyReferralLink} variant="outline" size="sm">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Link
                  </Button>
                  <Button onClick={shareReferralLink} variant="outline" size="sm">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Referral Earnings</p>
                  <p className="text-xl font-bold">{fmtINR(user.referral.earnings || 0)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Referral Link</p>
                  <p className="text-sm font-mono bg-gray-50 p-2 rounded text-ellipsis overflow-hidden">
                    {window.location.origin}/signup?ref={user.referral.code}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => window.location.href = '/app/invest'}>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Start New Investment</h3>
            <p className="text-sm text-muted-foreground">Explore investment plans and grow your wealth</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => window.location.href = '/app/wallet'}>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wallet className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Manage Wallet</h3>
            <p className="text-sm text-muted-foreground">Add funds or withdraw earnings</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => window.location.href = '/app/referrals'}>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Share className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Refer Friends</h3>
            <p className="text-sm text-muted-foreground">Earn by inviting friends to invest</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
