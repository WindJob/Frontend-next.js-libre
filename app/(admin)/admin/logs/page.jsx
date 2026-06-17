'use client';
import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { adminAPI } from '@/services/api';

export default function AdminLogs() {
  const [logs,    setLogs]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter,  setFilter]  = useState('');

  useEffect(() => {
    adminAPI.getLogs({ limit: 200 }).then(r => setLogs(Array.isArray(r.data) ? r.data : [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = filter ? logs.filter(l => l.action?.toLowerCase().includes(filter.toLowerCase()) || l.user_id?.toString().includes(filter)) : logs;

  const LEVEL_CLS = { error: 'text-error', warning: 'text-amber-600', info: 'text-primary', success: 'text-secondary' };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 flex-1 px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-black text-on-surface">Journaux d'activité</h1>
            <p className="text-on-surface-variant text-sm mt-1">{logs.length} entrée{logs.length > 1 ? 's' : ''}</p>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-base">search</span>
            <input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Filtrer les journaux…" className="input-field pl-10 py-2.5 text-sm w-60" />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-secondary border-t-transparent rounded-full animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="card p-16 text-center"><span className="material-symbols-outlined text-5xl text-on-surface-variant/20 block mb-4">history</span><p className="text-on-surface-variant">Aucun journal trouvé</p></div>
        ) : (
          <div className="card overflow-hidden">
            <div className="divide-y divide-outline max-h-[700px] overflow-y-auto custom-scrollbar">
              {filtered.map((log, i) => (
                <div key={i} className="px-5 py-3 hover:bg-surface-secondary transition-colors flex items-start gap-4">
                  <span className={`material-symbols-outlined text-sm mt-0.5 ${LEVEL_CLS[log.level] || 'text-on-surface-variant'}`}>
                    {log.level === 'error' ? 'error' : log.level === 'warning' ? 'warning' : 'info'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-on-surface font-mono truncate">{log.action || log.message || JSON.stringify(log)}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      {log.user_id && <span className="text-xs text-on-surface-variant">User #{log.user_id}</span>}
                      <span className="text-xs text-on-surface-variant">{log.created_at ? new Date(log.created_at).toLocaleString('fr-FR') : ''}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
