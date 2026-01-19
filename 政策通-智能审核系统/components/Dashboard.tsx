import React from 'react';
import { RECENT_AUDITS, TREND_DATA } from '../constants';
import { AuditStatus, AuditItem } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
    onAuditClick: (item: AuditItem) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onAuditClick }) => {
    return (
        <div className="p-8 h-full overflow-y-auto">
            <header className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800">下午好，审核员</h2>
                <p className="text-slate-500 mt-1">今天有 12 个新申请等待您的复核，系统已自动标记 3 个高风险项目。</p>
            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                    { label: '待审核项目', value: '24', icon: 'pending_actions', color: 'text-blue-500', bg: 'bg-blue-50' },
                    { label: '本周已通过', value: '156', icon: 'check_circle', color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: '高风险预警', value: '8', icon: 'warning', color: 'text-rose-500', bg: 'bg-rose-50' },
                    { label: '平均处理时长', value: '1.2天', icon: 'timer', color: 'text-purple-500', bg: 'bg-purple-50' },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                            <span className="material-symbols-outlined">{stat.icon}</span>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-800">审核趋势分析</h3>
                        <select className="text-sm border-slate-200 rounded-lg text-slate-600 focus:ring-primary">
                            <option>最近7天</option>
                            <option>最近30天</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#1e293b' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent List */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                    <h3 className="font-bold text-slate-800 mb-4">待办事项</h3>
                    <div className="flex-1 overflow-y-auto space-y-4">
                        {RECENT_AUDITS.map((item) => (
                            <div 
                                key={item.id} 
                                onClick={() => onAuditClick(item)}
                                className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
                                        item.status === AuditStatus.FLAGGED ? 'bg-red-100 text-red-600' :
                                        item.status === AuditStatus.APPROVED ? 'bg-green-100 text-green-600' :
                                        'bg-blue-100 text-blue-600'
                                    }`}>
                                        {item.status === AuditStatus.FLAGGED ? '高风险' : item.status}
                                    </span>
                                    <span className="text-xs text-slate-400">{item.date}</span>
                                </div>
                                <h4 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-primary transition-colors">{item.title}</h4>
                                <div className="flex justify-between items-end">
                                    <p className="text-xs text-slate-500">{item.applicant}</p>
                                    <p className="text-xs font-mono font-medium text-slate-600">¥{(item.amount / 10000).toFixed(1)}万</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
