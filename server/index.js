import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API 路由
app.get('/api', (req, res) => {
  res.json({
    message: '政策审计系统 API',
    version: '1.0.0',
    endpoints: [
      'GET  /health - 健康检查',
      'GET  /api - API 信息',
      'GET  /api/audits - 获取审核列表',
      'POST /api/audits/:id/analyze - 分析审核风险'
    ]
  });
});

// 获取审核列表
app.get('/api/audits', (req, res) => {
  const mockAudits = [
    {
      id: '1',
      title: '某企业科技创新项目申报',
      applicant: '张三',
      date: '2026-01-20',
      status: 'pending',
      riskScore: 35,
      amount: 500000,
      category: '科技创新'
    },
    {
      id: '2',
      title: '研发费用补贴申请',
      applicant: '李四科技有限公司',
      date: '2026-01-19',
      status: 'reviewing',
      riskScore: 62,
      amount: 1200000,
      category: '研发补贴'
    },
    {
      id: '3',
      title: '数字化转型专项资金申请',
      applicant: '王五企业',
      date: '2026-01-18',
      status: 'approved',
      riskScore: 15,
      amount: 800000,
      category: '数字化转型'
    }
  ];
  res.json(mockAudits);
});

// 获取单个审核详情
app.get('/api/audits/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    id,
    title: '某企业科技创新项目申报',
    applicant: '张三',
    date: '2026-01-20',
    status: 'pending',
    riskScore: 35,
    amount: 500000,
    category: '科技创新',
    content: `
# 项目申报材料

## 一、项目基本情况

### 1.1 项目名称
某企业科技创新项目

### 1.2 申报单位
- 单位名称：张三科技有限公司
- 统一社会信用代码：91310000XXXXXXXXXX
- 注册地址：XX市XX区XX路XX号

### 1.3 项目负责人
- 姓名：张三
- 职称：高级工程师
- 联系电话：138XXXXXXXX

## 二、项目内容

### 2.1 项目背景
本项目旨在开发基于人工智能的智能制造系统...

### 2.2 技术方案
采用深度学习算法实现...

### 2.3 预期成果
申请专利 5 项，软件著作权 3 项...

## 三、预算说明

### 3.1 总预算
项目总预算：50万元

### 3.2 预算明细
- 人员费：20万元
- 设备费：25万元
- 材料费：5万元

### 3.3 资金来源
- 申请专项资金：30万元
- 自筹资金：20万元
    `
  });
});

// 分析审核风险
app.post('/api/audits/:id/analyze', async (req, res) => {
  const { id } = req.params;
  // 这里可以集成 Gemini AI 进行实际分析
  // 目前返回模拟数据
  res.json({
    summary: '该项目申报材料较为完整，预算分配基本合理。建议关注：1) 人员费用占比略高；2) 设备采购需提供详细清单；3) 建议补充技术路线图。',
    score: 35,
    risks: [
      {
        id: 'r1',
        severity: 'medium',
        description: '人员费用占比 40%，超过建议的 35% 上限',
        suggestion: '建议补充人员投入明细，说明各项人员费用的合理性'
      },
      {
        id: 'r2',
        severity: 'low',
        description: '设备采购缺少具体型号和价格对比',
        suggestion: '补充设备采购的比价方案和选型说明'
      }
    ]
  });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({ error: '服务器内部错误' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 后台服务已启动: http://localhost:${PORT}`);
  console.log(`📡 API 端点:`);
  console.log(`   - GET  http://localhost:${PORT}/health`);
  console.log(`   - GET  http://localhost:${PORT}/api`);
  console.log(`   - GET  http://localhost:${PORT}/api/audits`);
  console.log(`   - POST http://localhost:${PORT}/api/audits/:id/analyze`);
});
