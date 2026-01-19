import React, { useState } from 'react';
import { MOCK_CUSTOMERS } from '../constants';
import { CustomerItem } from '../types';

export const CustomerManagement: React.FC = () => {
    const [selectedCustomer, setSelectedCustomer] = useState<CustomerItem | null>(MOCK_CUSTOMERS[1]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'cooperating':
                return <span className="px-2 py-0.5 rounded-md bg-green-50 text-green-600 text-[10px] font-bold border border-green-100">合作中</span>;
            case 'following':
                return <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[10px] font-bold border border-blue-100">跟进中</span>;
            case 'potential':
                return <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 text-[10px] font-bold border border-orange-100">潜在客户</span>;
            default:
                return null;
        }
    };

    const getPolicyCountBadge = (count: number) => {
        return <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-600 text-[10px] font-bold border border-purple-100">{count} 项</span>;
    };

    const handleCustomerClick = (customer: CustomerItem) => {
        setSelectedCustomer(customer);
        setIsSidebarOpen(true);
    };

    return (
        <div className="flex h-full w-full bg-[#f8fafc] overflow-hidden">
            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 mb-6 text-sm">
                        <span className="text-slate-400 flex items-center gap-1 font-bold">
                            <span className="material-symbols-outlined !text-base">folder_shared</span>
                            客户管理
                        </span>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-800 font-bold">详细名录</span>
                    </div>

                    {/* Header */}
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">客户管理详细名录</h1>
                            <p className="text-slate-500 text-sm mt-1">集成AI多维度画像，提供精准的客户关系洞察与政策匹配建议</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="h-10 px-4 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all flex items-center gap-2">
                                <span className="material-symbols-outlined">file_download</span>
                                导出报表
                            </button>
                            <button className="h-10 px-5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2">
                                <span className="material-symbols-outlined">add</span>
                                新增客户
                            </button>
                        </div>
                    </div>

                    {/* Filter Bar & List */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                        <div className="p-4 border-b border-slate-100 flex flex-wrap gap-4 items-center">
                            <div className="flex gap-2">
                                <button className="h-9 px-3 rounded-lg bg-slate-50 text-slate-600 text-xs font-semibold border border-transparent hover:border-slate-200 flex items-center gap-2">
                                    所属行业 <span className="material-symbols-outlined !text-base">expand_more</span>
                                </button>
                                <button className="h-9 px-3 rounded-lg bg-slate-50 text-slate-600 text-xs font-semibold border border-transparent hover:border-slate-200 flex items-center gap-2">
                                    企业规模 <span className="material-symbols-outlined !text-base">expand_more</span>
                                </button>
                            </div>
                            <div className="relative flex-1 max-w-md">
                                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                                    <span className="material-symbols-outlined !text-lg">search</span>
                                </span>
                                <input className="w-full h-9 pl-10 pr-4 rounded-lg bg-slate-100 border-none text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 transition-all" placeholder="搜索企业名称、代码或行业关键字..." type="text"/>
                            </div>
                            <div className="ml-auto flex items-center gap-2">
                                <span className="text-xs text-slate-400">共 {MOCK_CUSTOMERS.length + 1277} 家企业</span>
                                <div className="w-px h-4 bg-slate-200 mx-2"></div>
                                <button className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500">
                                    <span className="material-symbols-outlined">view_list</span>
                                </button>
                                <button className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500">
                                    <span className="material-symbols-outlined">grid_view</span>
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/50">
                                        <th className="px-6 py-4 text-[13px] font-bold text-slate-600">企业名称</th>
                                        <th className="px-6 py-4 text-[13px] font-bold text-slate-600">统一社会信用代码</th>
                                        <th className="px-6 py-4 text-[13px] font-bold text-slate-600 text-center">合作状态</th>
                                        <th className="px-6 py-4 text-[13px] font-bold text-slate-600 text-center">AI匹配政策</th>
                                        <th className="px-6 py-4 text-[13px] font-bold text-slate-600">最近沟通</th>
                                        <th className="px-6 py-4 text-[13px] font-bold text-slate-600 text-right">操作</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {MOCK_CUSTOMERS.map(customer => (
                                        <tr 
                                            key={customer.id} 
                                            onClick={() => handleCustomerClick(customer)}
                                            className={`cursor-pointer transition-colors group ${
                                                selectedCustomer?.id === customer.id 
                                                ? 'bg-blue-50/50 border-l-4 border-primary' 
                                                : 'hover:bg-slate-50 border-l-4 border-transparent'
                                            }`}
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className={`font-bold text-sm ${selectedCustomer?.id === customer.id ? 'text-primary' : 'text-slate-800'}`}>
                                                        {customer.name}
                                                    </span>
                                                    <span className="text-[11px] text-slate-400">{customer.industry} / {customer.location}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-mono text-slate-500">{customer.code}</td>
                                            <td className="px-6 py-4"><div className="flex justify-center">{getStatusBadge(customer.status)}</div></td>
                                            <td className="px-6 py-4"><div className="flex justify-center">{getPolicyCountBadge(customer.policyCount)}</div></td>
                                            <td className="px-6 py-4 text-xs text-slate-500">{customer.lastContact}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/5">
                                                    <span className="material-symbols-outlined !text-lg">more_vert</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* Pagination */}
                        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-xs text-slate-500">第 1 页，共 128 页</span>
                            <div className="flex items-center gap-1">
                                <button className="w-8 h-8 rounded flex items-center justify-center text-slate-400 hover:bg-white hover:shadow-sm transition-all"><span className="material-symbols-outlined !text-lg">chevron_left</span></button>
                                <button className="w-8 h-8 rounded bg-primary text-white font-bold text-xs shadow-sm">1</button>
                                <button className="w-8 h-8 rounded text-slate-600 font-bold text-xs hover:bg-white hover:shadow-sm transition-all">2</button>
                                <button className="w-8 h-8 rounded text-slate-600 font-bold text-xs hover:bg-white hover:shadow-sm transition-all">3</button>
                                <span className="px-1 text-slate-300">...</span>
                                <button className="w-8 h-8 rounded text-slate-600 font-bold text-xs hover:bg-white hover:shadow-sm transition-all">128</button>
                                <button className="w-8 h-8 rounded flex items-center justify-center text-slate-400 hover:bg-white hover:shadow-sm transition-all"><span className="material-symbols-outlined !text-lg">chevron_right</span></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            {isSidebarOpen && selectedCustomer && (
                <aside className="w-[360px] bg-[#f8fafc] border-l border-slate-200 flex flex-col shrink-0 transition-all duration-300">
                    <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">psychology</span>
                            <h2 className="font-bold text-slate-900">AI 企业画像摘要</h2>
                        </div>
                        <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-slate-600">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-5">
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-3 opacity-10">
                                <span className="material-symbols-outlined text-slate-900 !text-5xl">corporate_fare</span>
                            </div>
                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary font-bold text-xl mb-3">
                                    {selectedCustomer.name.charAt(0)}
                                </div>
                                <h3 className="font-bold text-slate-900 text-base mb-1">{selectedCustomer.name}</h3>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {selectedCustomer.tags.map((tag, idx) => (
                                        <span key={idx} className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                            idx % 2 === 0 ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                                        }`}>{tag}</span>
                                    ))}
                                    {selectedCustomer.tags.length === 0 && <span className="text-xs text-slate-400 italic">暂无标签</span>}
                                </div>
                                {selectedCustomer.stats && (
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                                            <p className="text-[10px] text-slate-400 mb-0.5">研发强度</p>
                                            <p className="text-sm font-bold text-green-600">{selectedCustomer.stats.rdRatio}</p>
                                        </div>
                                        <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                                            <p className="text-[10px] text-slate-400 mb-0.5">专利资产</p>
                                            <p className="text-sm font-bold text-slate-800">{selectedCustomer.stats.patents}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {selectedCustomer.aiSummary && (
                            <div className="space-y-3">
                                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-1">
                                    <span className="material-symbols-outlined !text-sm">bolt</span> 核心优势洞察
                                </h4>
                                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                                    {selectedCustomer.aiSummary.map((item, idx) => (
                                        <div key={idx} className="flex gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"></div>
                                            <p className="text-[13px] text-slate-600 leading-relaxed">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {selectedCustomer.policyRecommendations && (
                            <div className="space-y-3">
                                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-1">
                                    <span className="material-symbols-outlined !text-sm">emoji_events</span> 高匹配政策推荐
                                </h4>
                                <div className="space-y-2">
                                    {selectedCustomer.policyRecommendations.map((rec, idx) => (
                                        <div key={idx} className="bg-white p-4 rounded-xl border-l-4 border-l-purple-500 border-slate-200 hover:shadow-md transition-all cursor-pointer">
                                            <div className="flex justify-between items-start mb-2">
                                                <h5 className="text-[13px] font-bold text-slate-800 line-clamp-1">{rec.title}</h5>
                                                <span className="px-1.5 py-0.5 rounded bg-purple-500 text-white text-[9px] font-bold">{rec.match}% 匹配</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[11px] text-slate-500">额度：最高 {rec.maxAmount}</span>
                                                <span className="material-symbols-outlined !text-base text-slate-300">chevron_right</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        <button className="w-full h-11 rounded-xl bg-white border border-primary text-primary font-bold text-sm hover:bg-primary hover:text-white transition-all shadow-sm">
                            生成深度评估报告
                        </button>
                    </div>
                </aside>
            )}
        </div>
    );
};
