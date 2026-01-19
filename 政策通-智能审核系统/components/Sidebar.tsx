import React from 'react';

interface SidebarProps {
    currentView: string;
    onChangeView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
    const menuItems = [
        { id: 'dashboard', icon: 'dashboard', label: '控制台' },
        { id: 'customer', icon: 'group', label: '客户管理' },
        { id: 'audit', icon: 'gavel', label: '智能审核' },
        { id: 'contract', icon: 'description', label: '合同管理' },
        { id: 'project', icon: 'view_kanban', label: '项目管理' },
        { id: 'timesheet', icon: 'schedule', label: '工时管理' },
        { id: 'finance', icon: 'attach_money', label: '财务管理' },
        { id: 'data', icon: 'database', label: '数据源监控' },
        { id: 'policy', icon: 'radar', label: '政策追踪' },
        { id: 'report', icon: 'bar_chart', label: '统计报表' },
        { id: 'settings', icon: 'settings', label: '系统设置' },
    ];

    return (
        <aside class="w-64 bg-white border-r border-slate-200 flex flex-col h-full flex-shrink-0 z-20">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <span className="material-symbols-outlined text-white text-[20px]">policy</span>
                </div>
                <div>
                    <h1 className="font-bold text-lg text-slate-800 tracking-tight">政策通</h1>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">智能审核系统</p>
                </div>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onChangeView(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                            currentView === item.id 
                            ? 'bg-blue-50 text-primary font-semibold shadow-sm' 
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                    >
                        <span className={`material-symbols-outlined text-[22px] transition-colors ${
                            currentView === item.id ? 'filled' : ''
                        }`}>
                            {item.icon}
                        </span>
                        <span className="text-sm">{item.label}</span>
                        {currentView === item.id && (
                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"></span>
                        )}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100">
                <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                        JS
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-700 truncate">Jane Smith</p>
                        <p className="text-xs text-slate-400 truncate">高级审计员</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};