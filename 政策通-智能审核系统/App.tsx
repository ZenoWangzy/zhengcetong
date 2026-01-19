import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AuditReview } from './components/AuditReview';
import { AIChat } from './components/AIChat';
import { DataSourceMonitoring } from './components/DataSourceMonitoring';
import { ContractManagement } from './components/ContractManagement';
import { ProjectManagement } from './components/ProjectManagement';
import { CustomerManagement } from './components/CustomerManagement';
import { TimeManagement } from './components/TimeManagement';
import { PolicyTracking } from './components/PolicyTracking';
import { FinanceManagement } from './components/FinanceManagement';
import { AuditItem } from './types';

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState('dashboard');
    const [selectedAudit, setSelectedAudit] = useState<AuditItem | null>(null);

    const handleAuditClick = (item: AuditItem) => {
        setSelectedAudit(item);
        setCurrentView('audit-detail');
    };

    const handleBackToDashboard = () => {
        setSelectedAudit(null);
        setCurrentView('audit'); // or dashboard depending on flow
    };

    const renderContent = () => {
        switch (currentView) {
            case 'dashboard':
                return <Dashboard onAuditClick={handleAuditClick} />;
            case 'customer':
                return <CustomerManagement />;
            case 'audit':
                // For simplicity, reusing Dashboard list or AuditDetail for demo purposes
                // In a real app, this would be a full list view.
                return <Dashboard onAuditClick={handleAuditClick} />; 
            case 'audit-detail':
                return <AuditReview item={selectedAudit} onBack={handleBackToDashboard} />;
            case 'data':
                return <DataSourceMonitoring />;
            case 'contract':
                return <ContractManagement />;
            case 'project':
                return <ProjectManagement />;
            case 'timesheet':
                return <TimeManagement />;
            case 'finance':
                return <FinanceManagement />;
            case 'policy':
                return <PolicyTracking />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                        <span className="material-symbols-outlined text-6xl mb-4">construction</span>
                        <p>该模块正在建设中</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex h-screen w-full bg-slate-50">
            <Sidebar currentView={currentView} onChangeView={setCurrentView} />
            <main className="flex-1 min-w-0 h-full relative">
                {renderContent()}
                <AIChat />
            </main>
        </div>
    );
};

export default App;