import React from 'react';
import { Calendar, ExternalLink, ShieldCheck, AlertCircle, ShieldAlert } from 'lucide-react';

const History = ({ scans }) => {
  const sortedScans = [...scans].sort((a, b) => b.timestamp - a.timestamp);

  const getIcon = (level) => {
    switch (level) {
      case 'SAFE':
        return <ShieldCheck className="w-5 h-5 text-green-400" />;
      case 'SUSPICIOUS':
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      case 'DANGEROUS':
        return <ShieldAlert className="w-5 h-5 text-red-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Scan History</h2>
        <span className="bg-slate-800 text-slate-400 text-xs px-3 py-1 rounded-full uppercase tracking-widest">
          {scans.length} Scans Found
        </span>
      </div>

      {scans.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto">
            <Calendar className="w-8 h-8 text-slate-600" />
          </div>
          <p className="text-slate-500">
            No scans yet. Start scanning to see your history!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedScans.map((scan) => (
            <div
              key={scan.id}
              className="glass p-4 sm:p-6 rounded-2xl hover:bg-white/[0.07] transition-all group border-slate-700/50"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl bg-opacity-10 shrink-0 ${
                      scan.threatLevel === 'SAFE'
                        ? 'bg-green-500'
                        : scan.threatLevel === 'SUSPICIOUS'
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                  >
                    {getIcon(scan.threatLevel)}
                  </div>

                  <div>
                    <h4 className="font-medium text-slate-200 break-all mb-1">
                      {scan.url}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(scan.timestamp).toLocaleString()}
                      </span>

                      <span
                        className={`px-2 py-0.5 rounded-md ${
                          scan.threatLevel === 'SAFE'
                            ? 'bg-green-500/10 text-green-400'
                            : scan.threatLevel === 'SUSPICIOUS'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-red-500/10 text-red-400'
                        }`}
                      >
                        {scan.threatLevel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <a
                    href={
                      scan.url.startsWith('http')
                        ? scan.url
                        : `https://${scan.url}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-indigo-400 transition"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800/50">
                <p className="text-sm text-slate-400 line-clamp-2">
                  {scan.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
