import { AuditItem, AuditStatus, ChartData, RiskFactor, ContractItem, CustomerItem } from './types';

export const RECENT_AUDITS: AuditItem[] = [
    { id: 'APP-2024-001', title: '高新技术企业认定申请', applicant: '智行未来科技', date: '2024-05-20', status: AuditStatus.FLAGGED, riskScore: 78, amount: 1500000, category: '资质认定' },
    { id: 'APP-2024-002', title: '研发费用加计扣除', applicant: '深蓝动力', date: '2024-05-19', status: AuditStatus.APPROVED, riskScore: 12, amount: 450000, category: '税务优惠' },
    { id: 'APP-2024-003', title: '专精特新中小企业申报', applicant: '云端网络', date: '2024-05-19', status: AuditStatus.PENDING, riskScore: 45, amount: 800000, category: '项目申报' },
    { id: 'APP-2024-004', title: '绿色制造工厂补贴申请', applicant: '生态建材', date: '2024-05-18', status: AuditStatus.REJECTED, riskScore: 92, amount: 2000000, category: '环保补贴' },
    { id: 'APP-2024-005', title: '人才引进安居补贴', applicant: '王小明', date: '2024-05-18', status: AuditStatus.APPROVED, riskScore: 5, amount: 30000, category: '人才补贴' },
];

export const MOCK_RISKS: RiskFactor[] = [
    { id: 'r1', severity: 'high', description: '申请金额超出《高新技术企业补助办法》规定的年度上限 (100万)', suggestion: '建议核减预算至 100 万元或要求提供特殊审批文件。' },
    { id: 'r2', severity: 'medium', description: '附件“研发费用审计报告”签署日期早于项目立项日期', suggestion: '请申请人补正审计报告日期或提供合理解释。' },
    { id: 'r3', severity: 'low', description: '企业注册地址与实际经营地址不一致（工商信息比对）', suggestion: '建议实地考察或要求提供场地租赁合同补充说明。' },
];

export const TREND_DATA: ChartData[] = [
    { name: '周一', value: 12, uv: 4 },
    { name: '周二', value: 19, uv: 8 },
    { name: '周三', value: 15, uv: 12 },
    { name: '周四', value: 25, uv: 9 },
    { name: '周五', value: 32, uv: 15 },
    { name: '周六', value: 10, uv: 3 },
    { name: '周日', value: 8, uv: 2 },
];

export const AUDIT_CONTENT = `
一、项目基本情况
项目名称：新一代人工智能语义理解平台研发
申请单位：智行未来科技有限公司
法定代表人：张建国
注册资本：5000万元人民币

二、申请理由
随着全球数字化转型的加速，人工智能已成为推动社会生产力跨越式发展的核心引擎。本项目拟通过构建面向智慧政务的大规模语义理解平台，解决政务数据在跨部门协同中的碎片化与非结构化痛点。

三、预算明细
1. 设备购置费：80万元
2. 研发人员劳务费：60万元
3. 数据采集与标注：40万元
合计申请补助：180万元

四、预期成果
1. 完成政务语义大模型v1.0训练。
2. 申请发明专利3项。
3. 在相关核心期刊发表论文2篇。
`;

export const MOCK_CONTRACTS: ContractItem[] = [
    { 
        id: 'CT-2024042', 
        name: '高新企业认定辅导服务合同', 
        clientName: '未来科技无限公司', 
        clientInitial: 'F', 
        clientStyle: 'blue', 
        amount: 1200000, 
        date: '2024-03-15', 
        status: 'EXECUTING' 
    },
    { 
        id: 'CT-2024038', 
        name: '专精特新“小巨人”申报代理', 
        clientName: '盛世集团', 
        clientInitial: 'S', 
        clientStyle: 'orange', 
        amount: 450000, 
        date: '2024-02-28', 
        status: 'PENDING_PAYMENT' 
    },
    { 
        id: 'CT-2023156', 
        name: '省重点实验室建设申报顾问', 
        clientName: '绿洲物流', 
        clientInitial: 'L', 
        clientStyle: 'green', 
        amount: 880000, 
        date: '2023-11-10', 
        status: 'COMPLETED' 
    }
];

export const MOCK_CUSTOMERS: CustomerItem[] = [
    {
        id: '1',
        name: '深圳明略技术集团',
        industry: '人工智能',
        location: '广东省深圳市',
        code: '914403001922038216',
        status: 'cooperating',
        policyCount: 128,
        lastContact: '2023-10-24 电话回访',
        tags: []
    },
    {
        id: '2',
        name: '极光数据服务有限公司',
        industry: '云计算',
        location: '广东省深圳市',
        code: '9144030071526726XG',
        status: 'following',
        policyCount: 85,
        lastContact: '2023-10-22 方案演示',
        tags: ['高新技术', '专精特新'],
        stats: {
            rdRatio: '23.5%',
            patents: '4,500+'
        },
        aiSummary: [
            '在人工智能与云计算领域拥有深厚的技术积淀，多项专利处于国际领先地位。',
            '拥有强大的生态整合能力，年度研发投入占比较去年提升了 2.4 个百分点。'
        ],
        policyRecommendations: [
            { title: '国家级工业设计中心认定', match: 98, maxAmount: '500 万' },
            { title: '深圳市重大科技攻关专项', match: 92, maxAmount: '1000 万' }
        ]
    },
    {
        id: '3',
        name: '智控创新科技有限公司',
        industry: '无人机',
        location: '广东省深圳市',
        code: '91440300892424123K',
        status: 'potential',
        policyCount: 42,
        lastContact: '2023-10-20 初次接触',
        tags: []
    }
];
