export enum AuditStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    FLAGGED = 'FLAGGED'
}

export interface AuditItem {
    id: string;
    title: string;
    applicant: string;
    date: string;
    status: AuditStatus;
    riskScore: number;
    amount: number;
    category: string;
}

export interface RiskFactor {
    id: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    suggestion: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: Date;
}

export interface ChartData {
    name: string;
    value: number;
    uv?: number;
}

export type ContractStatus = 'EXECUTING' | 'PENDING_PAYMENT' | 'COMPLETED';

export interface ContractItem {
    id: string;
    name: string;
    clientName: string;
    clientInitial: string;
    clientStyle: 'blue' | 'orange' | 'green';
    amount: number;
    date: string;
    status: ContractStatus;
}

export interface CustomerItem {
    id: string;
    name: string;
    industry: string;
    location: string;
    code: string;
    status: 'cooperating' | 'following' | 'potential';
    policyCount: number;
    lastContact: string;
    tags: string[];
    stats?: {
        rdRatio: string;
        patents: string;
    };
    aiSummary?: string[];
    policyRecommendations?: {
        title: string;
        match: number;
        maxAmount: string;
    }[];
}
