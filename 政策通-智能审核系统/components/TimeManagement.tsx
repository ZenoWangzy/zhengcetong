import React from 'react';

export const TimeManagement: React.FC = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-[#f6f6f8] overflow-hidden">
             {/* Header */}
             <header className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0 z-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">工时管理中心</h2>
                            <p className="text-sm text-slate-500 mt-1">系统品牌：政策通 | 智能化项目申报工时记录与AI分析</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 items-center bg-slate-100 rounded-lg px-1 p-1">
                                <button className="flex items-center justify-center px-3 py-1 rounded bg-white shadow-sm text-xs font-medium text-slate-900 transition-all">
                                    日历视图
                                </button>
                                <button className="flex items-center justify-center px-3 py-1 rounded text-xs font-medium text-slate-500 hover:text-slate-900 transition-all">
                                    统计列表
                                </button>
                            </div>
                            <button className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm shadow-primary/30">
                                <span className="material-symbols-outlined text-[20px]">add</span>
                                填报工时
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 flex flex-col overflow-y-auto custom-scrollbar p-6 gap-6">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                         {/* Card 1 */}
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">本周总工时</p>
                            <div className="flex items-end gap-2">
                                <span className="text-2xl font-bold text-slate-900">38.5</span>
                                <span className="text-xs text-slate-400 mb-1">小时</span>
                            </div>
                            <div className="mt-2 h-1 w-full bg-slate-100 rounded-full">
                                <div className="h-1 bg-primary w-[75%] rounded-full"></div>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">活跃申报项目</p>
                            <div className="flex items-end gap-2">
                                <span className="text-2xl font-bold text-slate-900">4</span>
                                <span className="text-xs text-slate-400 mb-1">个</span>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">平均每日投入</p>
                            <div className="flex items-end gap-2">
                                <span className="text-2xl font-bold text-slate-900">7.7</span>
                                <span className="text-xs text-slate-400 mb-1">小时</span>
                            </div>
                        </div>
                        {/* Card 4 */}
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">填报合规率</p>
                            <div className="flex items-end gap-2">
                                <span className="text-2xl font-bold text-emerald-500">100%</span>
                            </div>
                        </div>
                    </div>

                    {/* Calendar */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
                        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <h3 className="text-lg font-bold text-slate-900">2024年11月</h3>
                                <div className="flex gap-1">
                                    <button className="p-1 hover:bg-slate-100 rounded"><span className="material-symbols-outlined text-[20px]">chevron_left</span></button>
                                    <button className="p-1 hover:bg-slate-100 rounded"><span className="material-symbols-outlined text-[20px]">chevron_right</span></button>
                                </div>
                                <button className="px-3 py-1 text-xs font-medium border border-slate-200 rounded-lg hover:bg-slate-50">今天</button>
                            </div>
                            <div className="flex gap-2">
                                <span className="flex items-center gap-1.5 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-primary"></div> 技术先进型</span>
                                <span className="flex items-center gap-1.5 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-purple-500"></div> 专精特新</span>
                                <span className="flex items-center gap-1.5 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-amber-500"></div> 研发费用</span>
                            </div>
                        </div>
                        <div className="flex-1 grid grid-cols-7 border-collapse">
                             {['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map((day, i) => (
                                <div key={day} className={`py-2 text-center text-xs font-bold text-slate-400 border-b ${i < 6 ? 'border-r' : ''} border-slate-100 bg-slate-50/50 uppercase tracking-widest ${i >= 5 ? 'text-primary/60' : ''}`}>{day}</div>
                            ))}
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/30 text-slate-400">28</div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/30 text-slate-400">29</div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/30 text-slate-400">30</div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/30 text-slate-400">31</div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100">
                                <span className="font-medium">1</span>
                                <div className="mt-1 space-y-1">
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-primary/10 text-primary border border-primary/20 truncate">技术申报 (4h)</div>
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-purple-100 text-purple-700 border border-purple-200 truncate">小巨人材料 (4h)</div>
                                </div>
                            </div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/50">2</div>
                            <div className="min-h-[120px] p-2 border-b border-slate-100 bg-slate-50/50">3</div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100">
                                <span className="font-medium">4</span>
                                <div className="mt-1 space-y-1">
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-primary/10 text-primary border border-primary/20 truncate">技术申报 (8h)</div>
                                </div>
                            </div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-blue-50/30">
                                <span className="font-medium">5</span>
                                <div className="mt-1 space-y-1">
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-amber-100 text-amber-700 border border-amber-200 truncate">费用核算 (3h)</div>
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-slate-100 text-slate-600 border border-slate-200 truncate">内部培训 (2h)</div>
                                </div>
                            </div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100">
                                <span className="font-medium">6</span>
                                <div className="mt-1 space-y-1">
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-primary/10 text-primary border border-primary/20 truncate">技术申报 (5.5h)</div>
                                </div>
                            </div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 text-primary">
                                <span className="font-bold">7</span>
                                <div className="mt-1 space-y-1">
                                    <div className="px-1.5 py-0.5 text-[10px] rounded bg-primary text-white border border-primary/20 truncate shadow-sm">今日待填报...</div>
                                </div>
                            </div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100">8</div>
                            <div className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/50">9</div>
                            <div className="min-h-[120px] p-2 border-b border-slate-100 bg-slate-50/50">10</div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <aside className="w-80 bg-white border-l border-slate-200 flex flex-col z-10 shadow-xl shadow-slate-200/20">
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-primary/5 to-transparent">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">analytics</span>
                            <h3 className="font-bold text-slate-900">AI 工时分析</h3>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        <div>
                            <h4 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-wider">本周政策项目投入</h4>
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[11px] mb-1">
                                        <span className="text-slate-600">技术申报项目</span>
                                        <span className="font-bold">17.5h (45%)</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full w-[45%]"></div>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[11px] mb-1">
                                        <span className="text-slate-600">小巨人认定</span>
                                        <span className="font-bold">12.0h (31%)</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-purple-500 rounded-full w-[31%]"></div>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[11px] mb-1">
                                        <span className="text-slate-600">研发加计扣除</span>
                                        <span className="font-bold">6.0h (16%)</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 rounded-full w-[16%]"></div>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-[11px] mb-1">
                                        <span className="text-slate-600">其他/政策追踪</span>
                                        <span className="font-bold">3.0h (8%)</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-400 rounded-full w-[8%]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <h4 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-[16px] text-purple-600">psychology</span>
                                AI 优化建议
                            </h4>
                            <div className="space-y-3">
                                <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        <span className="font-bold text-purple-700">政策优先：</span>
                                        “政策通”检测到技术先进型项目申报截止时间仅剩 10 天。建议本周工时向该项倾斜 15%。
                                    </p>
                                </div>
                                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                        <span className="font-bold text-blue-700">自动同步：</span>
                                        AI 已根据您的“政策通”合同记录，自动匹配并预填了昨日 2 小时的合同起草工时。
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-primary to-[#2563eb] rounded-xl p-4 text-white relative overflow-hidden shadow-lg shadow-blue-500/20">
                            <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                            <div className="relative z-10">
                                <p className="text-xs text-blue-100 mb-1">申报产出价值比</p>
                                <div className="flex items-end gap-2 mb-2">
                                    <span className="text-3xl font-bold">1.24</span>
                                    <span className="text-xs mb-1 text-blue-100 flex items-center"><span className="material-symbols-outlined text-[12px]">trending_up</span> 高于平均</span>
                                </div>
                                <p className="text-[10px] text-blue-100/80 leading-tight">基于投入工时与申报成功率综合计算，您的效率在“政策通”系统中优于 85% 的顾问。</p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};
