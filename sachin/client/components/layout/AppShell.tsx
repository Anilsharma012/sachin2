import { Link, NavLink, Outlet } from "react-router-dom";
import { PropsWithChildren } from "react";
import { useAuth } from "@/hooks/useAuth";

function Item({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-3 py-2 rounded-md text-sm ${isActive ? "bg-primary/10 text-primary" : "text-foreground/70 hover:text-foreground"}`
      }
    >
      {children}
    </NavLink>
  );
}

export function UserShell({ children }: PropsWithChildren) {
  return (
    <div className="container py-6 grid md:grid-cols-[240px_1fr] gap-6">
      <aside className="rounded-xl border p-3 h-fit sticky top-24">
        <div className="font-semibold mb-2">User</div>
        <Item to="/app">Overview</Item>
        <Item to="/app/invest">Start Investment</Item>
        <Item to="/app/wallet">Wallet</Item>
        <Item to="/app/transactions">Transactions</Item>
        <Item to="/app/payouts">Payouts</Item>
        <Item to="/app/withdrawals">Withdrawals</Item>
        <Item to="/app/referrals">Referrals</Item>
        <Item to="/app/kyc">KYC</Item>
        <Item to="/app/support">Support</Item>
        <Item to="/app/profile">Profile</Item>
      </aside>
      <section>{children || <Outlet />}</section>
    </div>
  );
}

export function AdminShell({ children }: PropsWithChildren) {
  const { logout } = useAuth();
  const doLogout = async () => {
    try {
      await logout();
    } finally {
      window.location.href = "/admin/login";
    }
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-white min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="text-xl font-semibold">Admin Panel</span>
            </div>
            
            <nav className="space-y-2">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">MAIN</div>
              <NavLink to="/admin" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>📊</span>
                <span>Dashboard</span>
              </NavLink>
              
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 mt-6">MANAGEMENT</div>
              <NavLink to="/admin/users" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>👥</span>
                <span>Users & KYC</span>
              </NavLink>
              <NavLink to="/admin/plans" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>📋</span>
                <span>Plans & Rules</span>
              </NavLink>
              <NavLink to="/admin/investments" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>💰</span>
                <span>Investments</span>
              </NavLink>
              <NavLink to="/admin/wallet" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>💳</span>
                <span>Wallet & Ledger</span>
              </NavLink>
              <NavLink to="/admin/referrals" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>🔗</span>
                <span>Referrals</span>
              </NavLink>
              <NavLink to="/admin/support" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>🎧</span>
                <span>Support Desk</span>
              </NavLink>
              <NavLink to="/admin/settings" className={({ isActive }) => 
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }>
                <span>⚙️</span>
                <span>Settings</span>
              </NavLink>
            </nav>
            
            <div className="mt-8 pt-6 border-t border-slate-700">
              <button 
                onClick={doLogout} 
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors w-full"
              >
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>
        
        {/* Main Content */}
        <main className="flex-1 p-6">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
