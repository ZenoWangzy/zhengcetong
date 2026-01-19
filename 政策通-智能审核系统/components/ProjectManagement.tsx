import React from 'react';

export const ProjectManagement: React.FC = () => {
    return (
        <div className="flex flex-col h-full bg-[#f6f6f8] relative">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0 z-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">项目管理看板</h2>
                            <p className="text-sm text-slate-500 mt-1">基于政策通 AI 的项目实时追踪与申报辅导</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="hidden md:flex h-9 items-center bg-slate-100 rounded-lg px-1 p-1">
                                <button className="flex items-center justify-center px-3 py-1 rounded bg-white shadow-sm text-xs font-medium text-slate-900 transition-all">
                                    <span className="material-symbols-outlined text-[16px] mr-1">view_kanban</span> 看板
                                </button>
                                <button className="flex items-center justify-center px-3 py-1 rounded text-xs font-medium text-slate-500 hover:text-slate-900 transition-all">
                                    <span className="material-symbols-outlined text-[16px] mr-1">table_rows</span> 列表
                                </button>
                            </div>
                            <button className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm shadow-blue-500/30">
                                <span className="material-symbols-outlined text-[20px]">add</span>
                                新建申报项目
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
                        <div className="relative w-full md:w-80">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-slate-400 text-[20px]">search</span>
                            </div>
                            <input className="block w-full pl-10 pr-3 py-2 border-none ring-1 ring-slate-200 rounded-lg bg-slate-50 text-sm placeholder-slate-400 focus:ring-2 focus:ring-primary focus:bg-white transition-all" placeholder="搜索项目或政策..." type="text" />
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto hide-scroll">
                            <button className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-full bg-white text-xs font-medium text-slate-600 hover:bg-slate-50">
                                <span>负责部门</span>
                                <span className="material-symbols-outlined text-[16px]">expand_more</span>
                            </button>
                            <button className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-full bg-white text-xs font-medium text-slate-600 hover:bg-slate-50">
                                <span>AI 预审状态</span>
                                <span className="material-symbols-outlined text-[16px]">expand_more</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            
            <div className="flex-1 flex overflow-hidden">
                <div className="flex-1 overflow-x-auto overflow-y-hidden bg-[#f6f6f8]">
                    <div className="h-full flex px-6 py-6 gap-6 min-w-max">
                        {/* Column 1 */}
                        <div className="w-[320px] flex flex-col h-full rounded-xl bg-slate-100/50 border border-slate-200/60">
                            <div className="p-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-slate-400"></div>
                                    <h3 className="text-sm font-bold text-slate-700">资料收集</h3>
                                    <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-1.5 rounded-sm">4</span>
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                                <div className="group bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/50 cursor-pointer transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-100">AI预审: 补件中</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 leading-tight mb-1">2024年高新认定</h4>
                                    <p className="text-xs text-slate-500 mb-3">政策: 高新技术企业认定办法</p>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[10px] text-slate-500 font-medium w-8">35%</span>
                                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary rounded-full w-[35%]"></div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                                        <div className="flex items-center gap-1.5 text-slate-500">
                                            <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                                            <span className="text-[10px]">10月15日截止</span>
                                        </div>
                                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">研发部</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Column 2 */}
                        <div className="w-[320px] flex flex-col h-full rounded-xl bg-slate-100/50 border border-slate-200/60">
                            <div className="p-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-blue-400"></div>
                                    <h3 className="text-sm font-bold text-slate-700">AI 智能审核</h3>
                                    <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-1.5 rounded-sm">2</span>
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                                <div className="group bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/10 via-primary to-primary/10"></div>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                            <span className="material-symbols-outlined text-[12px] animate-spin">autorenew</span> AI分析中
                                        </span>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 leading-tight mb-1">省级工业中心评价</h4>
                                    <p className="text-xs text-slate-500 mb-3">政策: 省级企业技术中心认定</p>
                                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                                        <div className="flex items-center gap-1.5 text-slate-500">
                                            <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                                            <span className="text-[10px]">09月30日截止</span>
                                        </div>
                                        <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded">财务部</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div className="w-[320px] flex flex-col h-full rounded-xl bg-slate-100/50 border border-slate-200/60">
                            <div className="p-3 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                    <h3 className="text-sm font-bold text-slate-700">待提交 (合规)</h3>
                                    <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-1.5 rounded-sm">3</span>
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                                <div className="group bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-50 text-green-700 border border-green-100">AI预审: 通过</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 leading-tight mb-1">研发费用加计扣除</h4>
                                    <p className="text-xs text-slate-500 mb-3">政策: 税务总局2024新规</p>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[10px] text-slate-500 font-medium w-8">100%</span>
                                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500 rounded-full w-[100%]"></div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                                        <div className="flex items-center gap-1.5 text-slate-500">
                                            <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                                            <span className="text-[10px] text-red-500 font-medium">即将截止</span>
                                        </div>
                                        <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded">财务部</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <aside className="w-80 bg-white border-l border-slate-200 flex flex-col z-10 shadow-xl shadow-slate-200/50">
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-primary/5 to-transparent">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px]">psychology</span>
                            <h3 className="font-bold text-slate-900">AI 智能建议</h3>
                        </div>
                        <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        <div className="bg-amber-50 rounded-lg p-3 border border-amber-100">
                            <div className="flex gap-3">
                                <div className="mt-0.5 text-amber-500">
                                    <span className="material-symbols-outlined text-[20px]">warning</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1">材料完整性提醒</h4>
                                    <p className="text-xs text-slate-600 leading-relaxed mb-2">项目“高新认定”缺少<span className="font-bold">近三年审计报告</span>。建议在10月1日前补充上传。</p>
                                    <button className="text-[10px] font-medium text-amber-700 hover:underline flex items-center">
                                        立即补充 <span className="material-symbols-outlined text-[12px] ml-0.5">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                            <div className="flex gap-3">
                                <div className="mt-0.5 text-blue-500">
                                    <span className="material-symbols-outlined text-[20px]">lightbulb</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1">合规性预警</h4>
                                    <p className="text-xs text-slate-600 leading-relaxed mb-1">“省级工业中心”申报材料中，核心成员社保缴纳时长疑似不满足政策要求。</p>
                                    <button className="text-[10px] font-medium text-blue-600 hover:underline">查看分析详情</button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                            <div className="flex gap-3">
                                <div className="mt-0.5 text-slate-500">
                                    <span className="material-symbols-outlined text-[20px]">info</span>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1">新政匹配成功</h4>
                                    <p className="text-xs text-slate-600 leading-relaxed">检测到公司符合最新发布的“制造业数字化转型补助”，预估可申领金额：¥200k。</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-100">
                            <h4 className="text-[11px] font-bold text-slate-400 mb-3 uppercase tracking-widest">本月申报健康度</h4>
                            <div className="bg-primary rounded-xl p-4 text-white relative overflow-hidden shadow-lg shadow-blue-500/20">
                                <div className="relative z-10">
                                    <p className="text-xs text-blue-100 mb-1">预计通过率</p>
                                    <div className="flex items-end gap-2 mb-2">
                                        <span className="text-3xl font-bold">92%</span>
                                        <span className="text-xs mb-1 text-blue-100 flex items-center"><span className="material-symbols-outlined text-[12px]">trending_up</span> +4%</span>
                                    </div>
                                    <div className="w-full bg-white/20 rounded-full h-1.5">
                                        <div className="bg-white h-1.5 rounded-full w-[92%]"></div>
                                    </div>
                                </div>
                                <div className="absolute right-0 top-0 w-20 h-20 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};
