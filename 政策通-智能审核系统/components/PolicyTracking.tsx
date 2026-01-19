import React from 'react';

export const PolicyTracking: React.FC = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-[#f8fafc] overflow-hidden relative">
            {/* Header */}
            <header className="h-16 flex-shrink-0 border-b border-slate-200 bg-white flex items-center justify-between px-8 z-10">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-slate-800">政策智能监控追踪</span>
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded border border-blue-100 uppercase">政策通</span>
                    </div>
                    <div className="relative w-80 hidden md:block">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
                        <input className="w-full h-10 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400" placeholder="搜索政策关键字、文号或领域..." type="text" />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
                        <span className="material-symbols-outlined">history</span>
                    </button>
                    <div className="h-6 w-px bg-slate-200 mx-1"></div>
                    <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">add_task</span>
                        <span>新建追踪</span>
                    </button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
                    <div className="flex flex-col gap-4 mb-6">
                        <div className="flex border-b border-slate-200 overflow-x-auto">
                            <button className="px-6 py-3 border-b-2 border-primary text-primary text-sm font-bold whitespace-nowrap">全部动态 (24)</button>
                            <button className="px-6 py-3 border-b-2 border-transparent text-slate-500 text-sm font-medium hover:text-slate-700 whitespace-nowrap">征求意见中 (5)</button>
                            <button className="px-6 py-3 border-b-2 border-transparent text-slate-500 text-sm font-medium hover:text-slate-700 whitespace-nowrap">申报开启 (12)</button>
                            <button className="px-6 py-3 border-b-2 border-transparent text-slate-500 text-sm font-medium hover:text-slate-700 whitespace-nowrap">即将截止 (7)</button>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            <button className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 shadow-sm">
                                部委层级 <span className="material-symbols-outlined text-[16px]">keyboard_arrow_down</span>
                            </button>
                            <button className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 shadow-sm">
                                业务领域 <span className="material-symbols-outlined text-[16px]">keyboard_arrow_down</span>
                            </button>
                            <button className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 shadow-sm">
                                适配客户 <span className="material-symbols-outlined text-[16px]">keyboard_arrow_down</span>
                            </button>
                        </div>
                    </div>

                    <h3 className="text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-[0.2em]">活跃政策项目</h3>
                    <div className="grid gap-5">
                        {/* Card 1 */}
                        <div className="bg-white border border-red-100 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 px-4 py-1.5 bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider">
                                即将截止
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1 pr-12">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200">工信部</span>
                                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200">专精特新</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight">2024年第六批专精特新“小巨人”企业培育工作通知</h4>
                                    <p className="text-sm text-slate-500 mt-1.5 font-medium">工信厅企业函〔2024〕112号</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">距离截止</p>
                                    <p className="text-xl font-bold text-red-500 tabular-nums">02天 14:23:05</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-50">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-[20px]">auto_awesome</span>
                                    <span className="text-xs font-bold text-primary">智能匹配客户:</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-2.5 py-1 rounded bg-blue-50 text-primary text-[10px] font-bold border border-blue-100">拓扑深智科技</span>
                                    <span className="px-2.5 py-1 rounded bg-blue-50 text-primary text-[10px] font-bold border border-blue-100">中科智芯</span>
                                    <span className="px-2.5 py-1 rounded bg-blue-50 text-primary text-[10px] font-bold border border-blue-100">蓝箭航天</span>
                                </div>
                                <div className="ml-auto flex gap-3">
                                    <button className="text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1 transition-colors">查看指南</button>
                                    <button className="bg-primary hover:bg-blue-700 text-white text-xs font-bold px-5 py-2 rounded-lg transition-all shadow-md shadow-blue-100">一键申报</button>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all group relative">
                            <div className="absolute top-0 right-0 px-4 py-1.5 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider">
                                申报开启
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1 pr-12">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200">发改委</span>
                                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200">绿色低碳</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight">关于组织申报2024年度绿色技术推广目录的通知</h4>
                                    <p className="text-sm text-slate-500 mt-1.5 font-medium">发改环资〔2024〕456号</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">剩余天数</p>
                                    <p className="text-xl font-bold text-emerald-600">18天</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-50">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-[20px]">auto_awesome</span>
                                    <span className="text-xs font-bold text-primary">智能匹配客户:</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-2.5 py-1 rounded bg-blue-50 text-primary text-[10px] font-bold border border-blue-100">龙源电力</span>
                                    <span className="px-2.5 py-1 rounded bg-blue-50 text-primary text-[10px] font-bold border border-blue-100">金风科技</span>
                                </div>
                                <div className="ml-auto flex gap-3">
                                    <button className="text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1 transition-colors">详情</button>
                                    <button className="bg-primary hover:bg-blue-700 text-white text-xs font-bold px-5 py-2 rounded-lg transition-all shadow-md shadow-blue-100">去申报</button>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all group relative">
                            <div className="absolute top-0 right-0 px-4 py-1.5 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider">
                                征求意见中
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1 pr-12">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200">科技部</span>
                                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200">基础研究</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight">《国家自然科学基金联合基金项目管理办法》修订草案</h4>
                                    <p className="text-sm text-slate-500 mt-1.5 font-medium">意见反馈截止日期：2024-06-30</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">反馈阶段</p>
                                    <p className="text-xl font-bold text-blue-600">公示中</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-50">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-[20px]">campaign</span>
                                    <span className="text-xs font-bold text-primary">影响范围:</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-2.5 py-1 rounded bg-slate-50 text-slate-600 text-[10px] font-bold border border-slate-200">高等院校</span>
                                    <span className="px-2.5 py-1 rounded bg-slate-50 text-slate-600 text-[10px] font-bold border border-slate-200">科研院所</span>
                                </div>
                                <div className="ml-auto flex gap-3">
                                    <button className="text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1 transition-colors">查看全文</button>
                                    <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-5 py-2 rounded-lg transition-all">提交建议</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="w-80 flex-shrink-0 bg-[#f1f5f9] border-l border-slate-200 flex flex-col hidden xl:flex">
                    <div className="p-6 flex items-center justify-between">
                        <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">rss_feed</span>
                            政策情报流
                        </h3>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">实时更新</span>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-6 space-y-6 pb-24 custom-scrollbar">
                        <div className="relative pl-6 border-l-2 border-slate-300">
                            <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-primary ring-2 ring-white"></div>
                            <p className="text-[10px] text-slate-500 font-bold mb-1">10:42 AM · 工信部</p>
                            <p className="text-xs font-semibold text-slate-700 leading-relaxed">发布关于印发《制造业数字化转型行动方案》的通知，支持中小企业数字化诊断...</p>
                            <button className="inline-flex items-center gap-1 text-[10px] text-primary font-bold mt-2 hover:underline">
                                查看详情 <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                            </button>
                        </div>
                        <div className="relative pl-6 border-l-2 border-slate-300">
                            <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-400 ring-2 ring-white"></div>
                            <p className="text-[10px] text-slate-500 font-bold mb-1">09:15 AM · 上海市科委</p>
                            <p className="text-xs font-semibold text-slate-700 leading-relaxed">2024年度上海市科技型中小企业技术创新资金计划拟立项项目公示...</p>
                            <button className="inline-flex items-center gap-1 text-[10px] text-primary font-bold mt-2 hover:underline">
                                查看详情 <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                            </button>
                        </div>
                        <div className="relative pl-6 border-l-2 border-slate-300">
                            <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-400 ring-2 ring-white"></div>
                            <p className="text-[10px] text-slate-500 font-bold mb-1">昨天 · 财政部</p>
                            <p className="text-xs font-semibold text-slate-700 leading-relaxed">关于进一步支持重点群体创业就业有关税收政策的公告，延长执行期限...</p>
                        </div>
                        <div className="relative pl-6 border-l-2 border-slate-300">
                            <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-400 ring-2 ring-white"></div>
                            <p className="text-[10px] text-slate-500 font-bold mb-1">昨天 · 发改委</p>
                            <p className="text-xs font-semibold text-slate-700 leading-relaxed">公开征求《固定资产投资项目节能审查办法》修改意见的公告...</p>
                        </div>
                        <div className="relative pl-6 border-l-2 border-slate-300">
                            <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-400 ring-2 ring-white"></div>
                            <p className="text-[10px] text-slate-500 font-bold mb-1">2024-06-18 · 广东省商务厅</p>
                            <p className="text-xs font-semibold text-slate-700 leading-relaxed">广东省关于开展2024年促进外贸高质量发展专项资金申报工作的通知...</p>
                        </div>
                    </div>
                </aside>
            </div>
            
            <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-[#7f13ec] to-[#3b82f6] shadow-xl shadow-blue-400/30 flex items-center justify-center text-white hover:scale-105 hover:shadow-2xl transition-all group z-50">
                <span className="material-symbols-outlined text-[28px] group-hover:rotate-12 transition-transform">bolt</span>
                <span className="absolute right-16 bg-slate-800 text-white text-xs font-bold py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
                    政策通 AI 辅助分析
                </span>
            </button>
        </div>
    );
};
