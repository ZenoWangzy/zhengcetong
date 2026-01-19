import React from 'react';
import { MOCK_CONTRACTS } from '../constants';
import { ContractItem } from '../types';

export const ContractManagement: React.FC = () => {
    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'EXECUTING':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'PENDING_PAYMENT':
                return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'COMPLETED':
                return 'bg-green-100 text-green-800 border-green-200';
            default:
                return 'bg-slate-100 text-slate-800 border-slate-200';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'EXECUTING': return '执行中';
            case 'PENDING_PAYMENT': return '待回款';
            case 'COMPLETED': return '已完成';
            default: return status;
        }
    };

    const getClientAvatarStyle = (style: string) => {
        switch (style) {
            case 'blue': return 'bg-indigo-100 text-indigo-600';
            case 'orange': return 'bg-orange-100 text-orange-600';
            case 'green': return 'bg-green-100 text-green-600';
            default: return 'bg-slate-100 text-slate-600';
        }
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-[#f6f6f8] overflow-hidden">
            <div className="flex-1 overflow-y-auto">
                <div className="w-full max-w-[1200px] mx-auto p-4 md:p-8 flex flex-col gap-6">
                    {/* Header */}
                    <div className="flex flex-wrap justify-between items-center gap-4">
                        <div>
                            <h2 className="text-[#111318] text-3xl font-black leading-tight tracking-[-0.033em]">合同管理中心</h2>
                            <p className="text-gray-500 text-sm mt-1">在“政策通”中统一管理项目申报合同、回款状态及申报进度</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-lg shadow-sm transition-all">
                                <span className="material-symbols-outlined text-[20px]">download</span>
                                <span className="text-sm font-bold">导出报表</span>
                            </button>
                            <button className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow-sm transition-all active:scale-95">
                                <span className="material-symbols-outlined text-[20px]">cloud_upload</span>
                                <span className="text-sm font-bold">合同导入</span>
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-xl p-6 border border-[#dbdfe6] shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-gray-600 text-sm font-medium">合同总金额</p>
                                <span className="material-symbols-outlined text-primary bg-blue-50 p-1.5 rounded-lg">payments</span>
                            </div>
                            <p className="text-[#111318] text-2xl font-bold tracking-tight">¥12,580,000</p>
                            <div className="flex items-center gap-1 mt-2 text-[#07883b] text-xs font-medium">
                                <span className="material-symbols-outlined text-[16px]">trending_up</span>
                                <span>较上月 +12%</span>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-6 border border-[#dbdfe6] shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-gray-600 text-sm font-medium">待回款金额</p>
                                <span className="material-symbols-outlined text-orange-500 bg-orange-50 p-1.5 rounded-lg">account_balance</span>
                            </div>
                            <p className="text-[#111318] text-2xl font-bold tracking-tight">¥3,450,000</p>
                            <div className="flex items-center gap-1 mt-2 text-orange-600 text-xs font-medium">
                                <span>5 笔款项待申报回款</span>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-6 border border-[#dbdfe6] shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <p className="text-gray-600 text-sm font-medium">即将到期 (30天内)</p>
                                <span className="material-symbols-outlined text-red-500 bg-red-50 p-1.5 rounded-lg">event_busy</span>
                            </div>
                            <p className="text-[#111318] text-2xl font-bold tracking-tight">8 个合同</p>
                            <div className="flex items-center gap-1 mt-2 text-[#e73908] text-xs font-medium">
                                <span className="material-symbols-outlined text-[16px]">warning</span>
                                <span>需尽快处理政策续申</span>
                            </div>
                        </div>
                    </div>

                    {/* Search & Filter */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-4 rounded-xl border border-[#dbdfe6] shadow-sm">
                        <div className="relative w-full lg:w-96 group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors">search</span>
                            </div>
                            <input 
                                className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg leading-5 bg-[#f0f2f4] text-[#111318] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 sm:text-sm transition-all" 
                                placeholder="搜索合同名称、编号或客户名" 
                                type="text"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto">
                            <button className="flex items-center justify-center h-9 px-4 rounded-lg bg-[#111318] text-white text-sm font-medium whitespace-nowrap transition-colors">
                                全部状态
                            </button>
                            {['执行中', '已完成', '待回款'].map(status => (
                                <button key={status} className="flex items-center justify-center h-9 px-4 rounded-lg bg-[#f0f2f4] hover:bg-gray-200 text-[#111318] text-sm font-medium whitespace-nowrap transition-colors">
                                    {status}
                                </button>
                            ))}
                            <button className="flex items-center justify-center size-9 rounded-lg border border-gray-200 text-gray-500 hover:text-primary hover:border-primary transition-colors ml-auto lg:ml-0">
                                <span className="material-symbols-outlined text-[20px]">filter_list</span>
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white border border-[#dbdfe6] rounded-xl overflow-hidden shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold w-32">合同编号</th>
                                        <th className="px-6 py-4 font-semibold">合同名称</th>
                                        <th className="px-6 py-4 font-semibold">关联客户</th>
                                        <th className="px-6 py-4 font-semibold text-right">合同金额</th>
                                        <th className="px-6 py-4 font-semibold w-32">签署日期</th>
                                        <th className="px-6 py-4 font-semibold text-center w-32">合同状态</th>
                                        <th className="px-6 py-4 font-semibold text-right w-24">操作</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {MOCK_CONTRACTS.map((contract) => (
                                        <tr key={contract.id} className="bg-white hover:bg-gray-50 transition-colors group">
                                            <td className="px-6 py-4 font-medium text-[#111318] whitespace-nowrap">{contract.id}</td>
                                            <td className="px-6 py-4 font-medium text-primary hover:underline cursor-pointer">{contract.name}</td>
                                            <td className="px-6 py-4 text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <div className={`size-6 rounded flex items-center justify-center text-xs font-bold ${getClientAvatarStyle(contract.clientStyle)}`}>
                                                        {contract.clientInitial}
                                                    </div>
                                                    {contract.clientName}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-[#111318] text-right tabular-nums">¥{contract.amount.toLocaleString()}</td>
                                            <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{contract.date}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusStyle(contract.status)}`}>
                                                    {getStatusLabel(contract.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-gray-400 hover:text-primary transition-colors p-1 rounded-md hover:bg-gray-100">
                                                    <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* Pagination */}
                        <div className="flex items-center justify-between p-4 border-t border-gray-100 bg-white">
                            <p className="text-sm text-gray-500">
                                显示 <span className="font-medium text-[#111318]">1</span> 到 <span className="font-medium text-[#111318]">{MOCK_CONTRACTS.length}</span> 条，共 <span className="font-medium text-[#111318]">48</span> 条记录
                            </p>
                            <div className="flex gap-2">
                                <button className="flex items-center justify-center px-3 py-1.5 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                                    上一页
                                </button>
                                <button className="flex items-center justify-center px-3 py-1.5 text-sm font-medium text-white bg-primary border border-primary rounded-lg hover:bg-blue-700">
                                    1
                                </button>
                                <button className="flex items-center justify-center px-3 py-1.5 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                                    2
                                </button>
                                <button className="flex items-center justify-center px-3 py-1.5 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                                    下一页
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
