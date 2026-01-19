import React, { useState, useEffect } from 'react';
import { AuditItem, RiskFactor, AuditStatus } from '../types';
import { AUDIT_CONTENT, MOCK_RISKS } from '../constants';
import { analyzeAuditRisk } from '../services/geminiService';

interface AuditReviewProps {
    item: AuditItem | null;
    onBack: () => void;
}

export const AuditReview: React.FC<AuditReviewProps> = ({ item, onBack }) => {
    const [aiAnalysis, setAiAnalysis] = useState<{summary: string, score: number} | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    useEffect(() => {
        // Simulate AI analysis on mount or via button
        if(item) {
           handleRunAI();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [item]);

    const handleRunAI = async () => {
        setIsAnalyzing(true);
        // In reality, we pass the real content. Using mock constant for demo.
        const resultString = await analyzeAuditRisk(AUDIT_CONTENT);
        try {
            const result = JSON.parse(resultString);
            setAiAnalysis(result);
        } catch (e) {
            setAiAnalysis({ summary: "解析错误", score: 50 });
        }
        setIsAnalyzing(false);
    }

    if (!item) return null;

    return (
        <div className="h-full flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">{item.title}</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                                {item.id}
                            </span>
                            <span className="text-xs text-slate-400">|</span>
                            <span className="text-xs text-slate-500">申请人: {item.applicant}</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-rose-50 text-rose-600 font-semibold rounded-lg text-sm hover:bg-rose-100 transition-colors">
                        驳回申请
                    </button>
                    <button className="px-4 py-2 bg-primary text-white font-semibold rounded-lg text-sm hover:bg-blue-600 shadow-md shadow-blue-200 transition-all">
                        通过审核
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Document View */}
                <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                    <div className="max-w-3xl mx-auto bg-white p-10 shadow-sm border border-slate-200 min-h-full rounded-xl">
                        <h3 className="text-center text-2xl font-serif font-bold text-slate-900 mb-8">项目申报书</h3>
                        <div className="prose prose-slate max-w-none whitespace-pre-wrap text-slate-700 leading-relaxed">
                            {AUDIT_CONTENT}
                        </div>
                    </div>
                </div>

                {/* AI Sidebar */}
                <div className="w-96 bg-white border-l border-slate-200 flex flex-col overflow-hidden shadow-xl z-20">
                    <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="material-symbols-outlined text-primary text-[24px]">psychology</span>
                            <h3 className="font-bold text-slate-800">AI 智能分析</h3>
                        </div>
                        <p className="text-xs text-slate-500">基于 Gemini-2.5-Pro 模型</p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-5 space-y-6">
                        {/* Score Card */}
                        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm relative overflow-hidden">
                            <div className={`absolute top-0 right-0 p-2 opacity-10 ${
                                (aiAnalysis?.score || item.riskScore) > 70 ? 'text-red-500' : 'text-emerald-500'
                            }`}>
                                <span className="material-symbols-outlined text-[80px]">shield</span>
                            </div>
                            <p className="text-sm font-medium text-slate-500 mb-2">综合风险评分</p>
                            <div className="flex items-end gap-2">
                                <span className={`text-4xl font-black ${
                                    (aiAnalysis?.score || item.riskScore) > 70 ? 'text-rose-500' : 'text-emerald-500'
                                }`}>
                                    {isAnalyzing ? '--' : (aiAnalysis?.score || item.riskScore)}
                                </span>
                                <span className="text-sm text-slate-400 mb-1">/ 100</span>
                            </div>
                            <div className="mt-3 text-xs text-slate-600 leading-snug">
                                {isAnalyzing ? '正在分析文档内容...' : (aiAnalysis?.summary || "AI 已检测到潜在的预算合规性风险，建议重点审查财务凭证。")}
                            </div>
                        </div>

                        {/* Risks List */}
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">关键风险点 ({MOCK_RISKS.length})</h4>
                            <div className="space-y-3">
                                {MOCK_RISKS.map((risk) => (
                                    <div key={risk.id} className="p-3 bg-white border border-slate-200 rounded-lg hover:border-orange-300 transition-colors group cursor-pointer">
                                        <div className="flex items-start gap-3">
                                            <span className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                                                risk.severity === 'high' ? 'bg-rose-500' : 
                                                risk.severity === 'medium' ? 'bg-orange-500' : 'bg-blue-500'
                                            }`} />
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800 leading-snug mb-1">
                                                    {risk.description}
                                                </p>
                                                <div className="text-xs text-slate-500 bg-slate-50 p-2 rounded mt-2 group-hover:bg-orange-50/50 transition-colors">
                                                    <span className="font-medium text-orange-600">AI 建议:</span> {risk.suggestion}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-4 border-t border-slate-100 bg-slate-50">
                        <button 
                            onClick={handleRunAI}
                            disabled={isAnalyzing}
                            className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-300 hover:border-primary hover:text-primary text-slate-600 rounded-lg text-sm font-semibold transition-all shadow-sm disabled:opacity-50"
                        >
                            <span className={`material-symbols-outlined text-[18px] ${isAnalyzing ? 'animate-spin' : ''}`}>refresh</span>
                            {isAnalyzing ? '重新分析中...' : '重新运行 AI 分析'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
