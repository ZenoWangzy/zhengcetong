import React from 'react';

export const FinanceManagement: React.FC = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-[#f6f6f8] overflow-hidden relative">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0 z-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">财务管理中心</h2>
                            <p className="text-sm text-slate-500 mt-1">监控项目申报资金动态，优化财务合规与激励核算</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-50 transition-colors">
                                <span className="material-symbols-outlined text-[20px]">download</span>
                                导出报表
                            </button>
                            <button className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm shadow-primary/30">
                                <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
                                录入凭证
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-bold text-slate-500 uppercase">年度累计申报金额</span>
                                <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                                    <span className="material-symbols-outlined text-[20px]">payments</span>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-slate-900">¥12,450,000</span>
                            </div>
                            <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-500 font-medium">
                                <span className="material-symbols-outlined text-[14px]">trending_up</span>
                                <span>较去年同期 +18.4%</span>
                            </div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-bold text-slate-500 uppercase">已到账补贴</span>
                                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-slate-900">¥3,200,000</span>
                            </div>
                            <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                                <span>占申报总额 25.7%</span>
                            </div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-bold text-slate-500 uppercase">研发支出占比</span>
                                <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
                                    <span className="material-symbols-outlined text-[20px]">biotech</span>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-slate-900">12.8%</span>
                            </div>
                            <div className="mt-2 flex items-center gap-1 text-[10px] text-amber-500 font-medium">
                                <span className="material-symbols-outlined text-[14px]">info</span>
                                <span>接近高企认定门槛(10%)</span>
                            </div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-bold text-slate-500 uppercase">待核销工时成本</span>
                                <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
                                    <span className="material-symbols-outlined text-[20px]">timer</span>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-slate-900">¥486,200</span>
                            </div>
                            <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                                <span>涉及 12 个在研项目</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-sm font-bold text-slate-700">申报项目收支趋势图 (近12个月)</h3>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                                        <span className="text-xs text-slate-500">申报金额</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                                        <span className="text-xs text-slate-500">实收补贴</span>
                                    </div>
                                </div>
                            </div>
                            <div className="h-64 flex items-end justify-between gap-4 pt-4 border-b border-slate-100 relative">
                                <div className="absolute inset-x-0 top-0 h-px bg-slate-50"></div>
                                <div className="absolute inset-x-0 top-1/4 h-px bg-slate-50"></div>
                                <div className="absolute inset-x-0 top-2/4 h-px bg-slate-50"></div>
                                <div className="absolute inset-x-0 top-3/4 h-px bg-slate-50"></div>
                                <div className="flex-1 flex flex-col items-center gap-1 group relative">
                                    <div className="w-full flex justify-center gap-1">
                                        <div className="w-3 bg-primary/40 rounded-t h-20"></div>
                                        <div className="w-3 bg-emerald-500/40 rounded-t h-8"></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2">1月</span>
                                </div>
                                <div className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex justify-center gap-1">
                                        <div className="w-3 bg-primary/60 rounded-t h-32"></div>
                                        <div className="w-3 bg-emerald-500/60 rounded-t h-12"></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2">2月</span>
                                </div>
                                <div className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex justify-center gap-1">
                                        <div className="w-3 bg-primary/80 rounded-t h-44"></div>
                                        <div className="w-3 bg-emerald-500/80 rounded-t h-20"></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2">3月</span>
                                </div>
                                <div className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex justify-center gap-1">
                                        <div className="w-3 bg-primary rounded-t h-56"></div>
                                        <div className="w-3 bg-emerald-500 rounded-t h-40"></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2">4月</span>
                                </div>
                                <div className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex justify-center gap-1">
                                        <div className="w-3 bg-primary/70 rounded-t h-48"></div>
                                        <div className="w-3 bg-emerald-500/70 rounded-t h-24"></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2">5月</span>
                                </div>
                                <div className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex justify-center gap-1">
                                        <div className="w-3 bg-primary/50 rounded-t h-36"></div>
                                        <div className="w-3 bg-emerald-500/50 rounded-t h-16"></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 mt-2">6月</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="text-sm font-bold text-slate-700">项目资金流水表</h3>
                                <div className="flex items-center gap-2">
                                    <div className="relative">
                                        <input className="text-xs pl-8 pr-3 py-1.5 border-none bg-slate-100 rounded-lg w-48 focus:ring-1 focus:ring-primary/30" placeholder="搜索流水..." type="text"/>
                                        <span className="material-symbols-outlined absolute left-2 top-1.5 text-[16px] text-slate-400">search</span>
                                    </div>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50 text-[10px] uppercase font-bold text-slate-500">
                                            <th className="px-6 py-3">流水号</th>
                                            <th className="px-6 py-3">项目名称</th>
                                            <th className="px-6 py-3">交易类型</th>
                                            <th className="px-6 py-3">金额 (CNY)</th>
                                            <th className="px-6 py-3">状态</th>
                                            <th className="px-6 py-3">日期</th>
                                            <th className="px-6 py-3">操作</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4 text-xs font-mono text-slate-500">TX-20240901</td>
                                            <td className="px-6 py-4">
                                                <div className="text-xs font-bold text-slate-900">2024专精特新“小巨人”补贴</div>
                                                <div className="text-[10px] text-slate-500">所属: 研发部</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">收入</span>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-bold text-slate-900">¥1,000,000.00</td>
                                            <td className="px-6 py-4">
                                                <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> 已入账
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-[10px] text-slate-500">2024-09-01</td>
                                            <td className="px-6 py-4">
                                                <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">visibility</span></button>
                                            </td>
                                        </tr>
                                        <tr className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4 text-xs font-mono text-slate-500">TX-20240828</td>
                                            <td className="px-6 py-4">
                                                <div className="text-xs font-bold text-slate-900">高新认定咨询费服务支出</div>
                                                <div className="text-[10px] text-slate-500">所属: 财务部</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-red-50 text-red-700 border border-red-100">支出</span>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-bold text-slate-900">¥50,000.00</td>
                                            <td className="px-6 py-4">
                                                <span className="flex items-center gap-1.5 text-[10px] text-amber-600 font-medium">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span> 审核中
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-[10px] text-slate-500">2024-08-28</td>
                                            <td className="px-6 py-4">
                                                <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">visibility</span></button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="w-80 bg-white border-l border-slate-200 flex flex-col z-10 shadow-xl shadow-slate-200/50">
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-primary/5 to-transparent">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">security</span>
                            <h3 className="font-bold text-slate-900">AI 财务风险提示</h3>
                        </div>
                        <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">2</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                            <div className="flex gap-3">
                                <div className="mt-0.5 text-red-500">
                                    <span className="material-symbols-outlined text-[20px]">report</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1">研发支出比例异常</h4>
                                    <p className="text-[11px] text-slate-600 leading-relaxed mb-2">
                                        AI 扫描发现本月 <span className="font-bold">研发工时占比</span> 骤降至 6%，可能影响下季度高企补贴申请合规性。
                                    </p>
                                    <button className="bg-white border border-red-200 text-red-600 px-3 py-1 rounded text-[10px] font-medium shadow-sm hover:shadow">立即核查</button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                            <div className="flex gap-3">
                                <div className="mt-0.5 text-amber-500">
                                    <span className="material-symbols-outlined text-[20px]">priority_high</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1">重复凭证预警</h4>
                                    <p className="text-[11px] text-slate-600 leading-relaxed mb-2">
                                        检测到 <span class="font-bold">#2024-F091</span> 与以往报销凭证高度重合，请确认是否存在重复入账风险。
                                    </p>
                                    <div className="flex gap-2">
                                        <button className="text-[10px] font-medium text-amber-700 hover:underline">查看对比</button>
                                        <button className="text-[10px] font-medium text-slate-400">标记为正常</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                            <div className="flex gap-3">
                                <div className="mt-0.5 text-primary">
                                    <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1">AI 申报建议</h4>
                                    <p className="text-[11px] text-slate-600 leading-relaxed mb-1">
                                        根据当前财务稳健性，AI 建议本月可优先启动“专精特新”二级梯队申报，成功率预估 92%。
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100">
                            <h4 className="text-[10px] font-bold text-slate-500 mb-3 uppercase tracking-wider">合规健康度指数</h4>
                            <div className="bg-gradient-to-br from-primary to-[#2563eb] rounded-xl p-4 text-white relative overflow-hidden shadow-lg shadow-blue-500/20">
                                <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                                <div className="relative z-10 text-center">
                                    <div className="text-4xl font-bold mb-1">94</div>
                                    <div className="text-[10px] text-blue-100">综合合规得分 (优)</div>
                                    <div className="w-full bg-black/20 rounded-full h-1 mt-3">
                                        <div className="bg-white h-1 rounded-full w-[94%]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};
