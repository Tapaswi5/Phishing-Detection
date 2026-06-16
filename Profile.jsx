import React from 'react';
import { User, Mail, Shield, BarChart3, Settings, ShieldAlert } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Profile = ({ profile, scans }) => {
  const stats = {
    safe: scans.filter(s => s.threatLevel === 'SAFE').length,
    suspicious: scans.filter(s => s.threatLevel === 'SUSPICIOUS').length,
    dangerous: scans.filter(s => s.threatLevel === 'DANGEROUS').length,
  };

  const chartData = [
    { name: 'Safe', value: stats.safe, color: '#4ade80' },
    { name: 'Suspicious', value: stats.suspicious, color: '#fbbf24' },
    { name: 'Dangerous', value: stats.dangerous, color: '#f87171' },
  ].filter(d => d.value > 0);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="glass rounded-3xl p-8 border-slate-700/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>

        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="relative">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-32 h-32 rounded-3xl object-cover ring-4 ring-slate-800 shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-2 rounded-xl shadow-lg border border-slate-900">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="text-center md:text-left space-y-3 flex-1">
            <h2 className="text-3xl font-bold">{profile.name}</h2>
            <div className="flex flex-col sm:flex-row gap-4 text-slate-400">
              <span className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                {profile.email}
              </span>
              <span className="flex items-center justify-center md:justify-start gap-2">
                <Shield className="w-4 h-4" />
                Member since {profile.joinedDate}
              </span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
              <span className="bg-indigo-600/20 text-indigo-400 text-xs font-bold px-3 py-1 rounded-full border border-indigo-500/20">
                VERIFIED USER
              </span>
              <span className="bg-emerald-600/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20">
                PRO PLAN
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl transition">
              <Settings className="w-5 h-5 text-slate-300" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-3xl border-slate-700/50 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500/10 p-2 rounded-lg">
              <BarChart3 className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="font-semibold text-slate-200">Total Scans</h3>
          </div>
          <div className="text-4xl font-bold">{scans.length}</div>
          <p className="text-xs text-slate-500">Cumulative scans performed</p>
        </div>

        <div className="glass p-6 rounded-3xl border-slate-700/50 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-500/10 p-2 rounded-lg">
              <ShieldAlert className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="font-semibold text-slate-200">Threats Found</h3>
          </div>
          <div className="text-4xl font-bold text-red-400">
            {stats.dangerous + stats.suspicious}
          </div>
          <p className="text-xs text-slate-500">Malicious links intercepted</p>
        </div>

        <div className="glass p-6 rounded-3xl border-slate-700/50 md:row-span-2">
          <h3 className="font-semibold text-slate-200 mb-6">
            Security Distribution
          </h3>

          {chartData.length > 0 ? (
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '12px',
                    }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="mt-4 space-y-2">
                {chartData.map((d, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: d.color }}
                      ></span>
                      <span className="text-slate-400">{d.name}</span>
                    </div>
                    <span className="font-bold">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-600 text-sm">
              No data to visualize
            </div>
          )}
        </div>

        <div className="md:col-span-2 glass p-6 rounded-3xl border-slate-700/50">
          <h3 className="font-semibold text-slate-200 mb-4">
            Security Insights
          </h3>

          <div className="space-y-3">
            <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="w-2 h-10 bg-indigo-500 rounded-full mt-1 shrink-0"></div>
              <div>
                <p className="text-sm font-medium">Auto-Scanning Enabled</p>
                <p className="text-xs text-slate-500">
                  PhishShield AI Pro is actively monitoring your dashboard for
                  suspicious activity.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="w-2 h-10 bg-emerald-500 rounded-full mt-1 shrink-0"></div>
              <div>
                <p className="text-sm font-medium">Safety Rating: Excellent</p>
                <p className="text-xs text-slate-500">
                  You have avoided {stats.dangerous} potential attacks this week.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
