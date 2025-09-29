import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Copy, Share, Users, DollarSign, Gift, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface ReferralUser {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  status: string;
}

export default function Referrals() {
  const { user } = useAuth();
  const [referralUsers, setReferralUsers] = useState<ReferralUser[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReferralData = async () => {
      try {
        // Load referral statistics
        const statsRes = await fetch("/api/app/overview", { credentials: "include" });
        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }
        
        // TODO: Add API endpoint to fetch users referred by current user
        // For now, we'll show a placeholder
        setReferralUsers([]);
      } catch (error) {
        console.error("Failed to load referral data:", error);
        toast.error("Failed to load referral data");
      } finally {
        setLoading(false);
      }
    };

    loadReferralData();
  }, []);

  const copyReferralLink = () => {
    const referralLink = `${window.location.origin}/signup?ref=${user?.referral?.code}`;
    navigator.clipboard.writeText(referralLink);
    toast.success("Referral link copied to clipboard!");
  };

  const shareReferralLink = () => {
    const referralLink = `${window.location.origin}/signup?ref=${user?.referral?.code}`;
    if (navigator.share) {
      navigator.share({
        title: 'Join Vyomkesh Industries Investment Platform',
        text: 'Start your investment journey with high returns and secure plans!',
        url: referralLink,
      });
    } else {
      copyReferralLink();
    }
  };

  const inr = (v: number) => `₹${Number(v || 0).toLocaleString("en-IN")}`;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-2xl font-bold">Referral Program</div>
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Referral Program</h1>
          <p className="text-muted-foreground">Earn by inviting friends to invest</p>
        </div>
      </div>

      {/* Referral Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Earnings</p>
                <h3 className="text-2xl font-bold mt-2">{inr(user?.referral?.earnings || 0)}</h3>
              </div>
              <div className="p-3 rounded-full bg-green-50">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Referred Users</p>
                <h3 className="text-2xl font-bold mt-2">{referralUsers.length}</h3>
              </div>
              <div className="p-3 rounded-full bg-blue-50">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Referral Tier</p>
                <h3 className="text-2xl font-bold mt-2">Tier {user?.referral?.tier || 1}</h3>
              </div>
              <div className="p-3 rounded-full bg-purple-50">
                <Gift className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Commission Rate</p>
                <h3 className="text-2xl font-bold mt-2">5%</h3>
              </div>
              <div className="p-3 rounded-full bg-orange-50">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referral Link */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Share className="h-5 w-5" />
            <span>Your Referral Link</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-3">
                Share this link with friends and earn 5% commission on their investments!
              </p>
              <div className="flex items-center space-x-2">
                <div className="flex-1 p-3 bg-gray-50 rounded-lg font-mono text-sm">
                  {window.location.origin}/signup?ref={user?.referral?.code}
                </div>
                <Button onClick={copyReferralLink} variant="outline">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                <Button onClick={shareReferralLink}>
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm font-medium mb-1">Your Referral Code</p>
                <code className="px-3 py-2 bg-blue-50 text-blue-700 rounded-md font-mono text-lg font-bold">
                  {user?.referral?.code}
                </code>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">How it works</p>
                <p className="text-sm text-muted-foreground">
                  When someone signs up using your link and makes an investment, you earn 5% commission.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Referred Users */}
      <Card>
        <CardHeader>
          <CardTitle>Your Referrals</CardTitle>
        </CardHeader>
        <CardContent>
          {referralUsers.length > 0 ? (
            <div className="space-y-4">
              {referralUsers.map((user) => (
                <div key={user._id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <p className="text-xs text-muted-foreground">
                      Joined: {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {user.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-muted-foreground">
                You haven't referred anyone yet. Start sharing your referral link to earn commissions!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
