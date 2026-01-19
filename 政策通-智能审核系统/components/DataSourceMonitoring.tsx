import React from 'react';

export const DataSourceMonitoring: React.FC = () => {
    return (
        <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-slate-50">
            {/* Header */}
            <header className="h-auto bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="flex flex-wrap justify-between items-center gap-4 px-8 py-5">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <h2 className="text-slate-900 text-2xl font-extrabold tracking-tight">数据源监控看板</h2>
                        </div>
                        <div className="flex items-center gap-3">
                            <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                系统运行正常
                            </p>
                            <span className="text-slate-300">|</span>
                            <p className="text-slate-400 text-xs">最后更新时间：14:32:05</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center bg-slate-100 rounded-lg p-1">
                            <button className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-white rounded shadow-sm">实时</button>
                            <button className="px-3 py-1.5 text-xs font-bold text-slate-500">历史</button>
                        </div>
                        <button className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white text-sm font-bold h-10 px-5 rounded-lg transition-all shadow-lg shadow-blue-500/20">
                            <span className="material-symbols-outlined text-[18px]">refresh</span>
                            <span>刷新数据</span>
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="flex flex-col gap-3 rounded-2xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-blue-50 text-primary rounded-lg">
                                    <span className="material-symbols-outlined text-2xl">router</span>
                                </div>
                                <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">+2 活跃</span>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">活跃数据源</p>
                                <p className="text-slate-900 text-3xl font-extrabold mt-1">86 <span className="text-slate-400 text-lg font-medium">/ 92</span></p>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="flex flex-col gap-3 rounded-2xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                                    <span className="material-symbols-outlined text-2xl">article</span>
                                </div>
                                <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">+15.4%</span>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">今日抓取政策</p>
                                <p className="text-slate-900 text-3xl font-extrabold mt-1">1,428</p>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="flex flex-col gap-3 rounded-2xl p-6 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-orange-50 text-orange-500 rounded-lg">
                                    <span className="material-symbols-outlined text-2xl">warning</span>
                                </div>
                                <span className="text-orange-600 bg-orange-50 px-2 py-1 rounded text-xs font-bold">-0.8% 优化</span>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">全局异常率</p>
                                <p className="text-slate-900 text-3xl font-extrabold mt-1">1.8%</p>
                            </div>
                        </div>
                    </div>

                    {/* Status Grid */}
                    <div>
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                                <h3 className="text-lg font-bold text-slate-800">各省市直连状态</h3>
                                <div className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded">自动轮询中</div>
                            </div>
                            <div className="flex gap-4 text-xs font-bold">
                                <span className="flex items-center gap-1.5 text-slate-600"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> 正常</span>
                                <span className="flex items-center gap-1.5 text-slate-600"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span> 延迟</span>
                                <span className="flex items-center gap-1.5 text-slate-600"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> 异常</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Province 1 */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-primary/30 transition-all group">
                                <div className="flex justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">account_balance</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">国家工信部</h4>
                                            <p className="text-[10px] text-slate-400 font-mono">miit.gov.cn</p>
                                        </div>
                                    </div>
                                    <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold border-t border-slate-50 pt-3">
                                    <span className="text-slate-400 uppercase">延时: <span className="text-slate-900">12ms</span></span>
                                    <span className="text-green-600">在线</span>
                                </div>
                            </div>
                            {/* Province 2 */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-primary/30 transition-all group">
                                <div className="flex justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">location_city</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">北京市政府</h4>
                                            <p className="text-[10px] text-slate-400 font-mono">beijing.gov.cn</p>
                                        </div>
                                    </div>
                                    <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold border-t border-slate-50 pt-3">
                                    <span className="text-slate-400 uppercase">延时: <span className="text-slate-900">45ms</span></span>
                                    <span className="text-green-600">在线</span>
                                </div>
                            </div>
                            {/* Province 3 */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-primary/30 transition-all group">
                                <div className="flex justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">science</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">上海科技局</h4>
                                            <p className="text-[10px] text-slate-400 font-mono">stcsm.sh.gov</p>
                                        </div>
                                    </div>
                                    <div className="h-2 w-2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]"></div>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold border-t border-slate-50 pt-3">
                                    <span className="text-slate-400 uppercase">延时: <span className="text-yellow-600">850ms</span></span>
                                    <span className="text-yellow-600">高延迟</span>
                                </div>
                            </div>
                            {/* Province 4 */}
                            <div className="bg-white border border-red-100 rounded-2xl p-5 shadow-sm relative overflow-hidden group">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                                <div className="flex justify-between mb-4 pl-1">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                                            <span className="material-symbols-outlined">error</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">浙江省政府</h4>
                                            <p className="text-[10px] text-slate-400 font-mono">zj.gov.cn</p>
                                        </div>
                                    </div>
                                    <div className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold border-t border-slate-50 pt-3 pl-1">
                                    <span className="text-red-500 uppercase">异常类型: 504</span>
                                    <button className="text-primary hover:underline">点击重试</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chart & Logs */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
                        {/* Chart */}
                        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-8 flex flex-col">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">政策抓取量趋势</h3>
                                    <p className="text-xs text-slate-400 font-medium">展示近 7 日通过 AI 自动分类入库的政策数量</p>
                                </div>
                                <div className="flex gap-1.5 p-1 bg-slate-50 rounded-lg">
                                    <button className="px-4 py-1.5 text-xs font-bold rounded-md bg-white shadow-sm text-primary">周报</button>
                                    <button className="px-4 py-1.5 text-xs font-bold rounded-md text-slate-500 hover:text-slate-700">月报</button>
                                </div>
                            </div>
                            <div className="relative flex-1 min-h-[250px] w-full mt-4">
                                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 200">
                                    <defs>
                                        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                                            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.1"></stop>
                                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path d="M0,150 C100,140 150,80 200,90 C250,100 300,40 400,60 C500,80 600,20 700,40 C750,50 800,45 800,45 L800,200 L0,200 Z" fill="url(#chartFill)"></path>
                                    <path d="M0,150 C100,140 150,80 200,90 C250,100 300,40 400,60 C500,80 600,20 700,40 C750,50 800,45" fill="none" stroke="#2563eb" strokeLinecap="round" strokeWidth="3"></path>
                                </svg>
                                <div className="flex justify-between mt-6 px-2">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Mon</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Tue</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Wed</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Thu</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Fri</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Sat</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Sun</span>
                                </div>
                            </div>
                        </div>

                        {/* Logs */}
                        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden">
                            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h3 className="text-sm font-bold text-slate-900">实时抓取日志</h3>
                                <span className="material-symbols-outlined text-slate-400 text-sm">history</span>
                            </div>
                            <div className="flex-1 overflow-y-auto custom-scrollbar">
                                <div className="flex flex-col">
                                    {/* Log Items */}
                                    <div className="p-4 border-b border-slate-50 hover:bg-slate-50/50 transition-colors flex gap-4">
                                        <span className="text-[10px] font-mono text-slate-400 mt-0.5">14:42:15</span>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-xs font-bold text-slate-800">成功抓取 12 条新政策</p>
                                            <span className="text-[10px] text-primary font-medium">来源：教育部门户网站</span>
                                        </div>
                                    </div>
                                    <div className="p-4 border-b border-slate-50 hover:bg-slate-50/50 transition-colors flex gap-4">
                                        <span className="text-[10px] font-mono text-slate-400 mt-0.5">14:40:02</span>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-xs font-bold text-red-500">连接超时：正在自动重试</p>
                                            <span className="text-[10px] text-slate-500 font-medium">来源：浙江省大数据中心</span>
                                        </div>
                                    </div>
                                    <div className="p-4 border-b border-slate-50 hover:bg-slate-50/50 transition-colors flex gap-4">
                                        <span className="text-[10px] font-mono text-slate-400 mt-0.5">14:38:45</span>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-xs font-bold text-slate-800">增量同步完成：无新变动</p>
                                            <span className="text-[10px] text-primary font-medium">来源：北京市人民政府</span>
                                        </div>
                                    </div>
                                     <div className="p-4 border-b border-slate-50 hover:bg-slate-50/50 transition-colors flex gap-4">
                                        <span className="text-[10px] font-mono text-slate-400 mt-0.5">14:35:10</span>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-xs font-bold text-yellow-600">检测到采集延迟较大</p>
                                            <span className="text-[10px] text-slate-500 font-medium">来源：上海市科技创新委</span>
                                        </div>
                                    </div>
                                     <div className="p-4 border-b border-slate-50 hover:bg-slate-50/50 transition-colors flex gap-4">
                                        <span className="text-[10px] font-mono text-slate-400 mt-0.5">14:32:00</span>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-xs font-bold text-slate-800">AI 语义分析：新增 3 条匹配政策</p>
                                            <span className="text-[10px] text-indigo-600 font-medium">引擎：智策 LLM-v4</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
