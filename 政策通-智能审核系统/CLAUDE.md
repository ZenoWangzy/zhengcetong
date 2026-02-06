# 政策通 - 智能审核系统

[根目录](../CLAUDE.md) > **政策通-智能审核系统**

> 最后更新：2026-01-19

## 变更记录 (Changelog)

| 日期 | 版本 | 变更内容 |
|------|------|----------|
| 2026-01-19 | v1.0.0 | 初始化模块文档 |

---

## 模块职责

本模块是政策审计系统的**前端应用**，基于 React + TypeScript + Vite 构建，负责：

1. **智能审核界面**：展示申报材料，集成 AI 风险分析
2. **全流程管理**：客户、项目、合同、财务、工时等业务管理界面
3. **数据可视化**：审核趋势分析、统计报表展示
4. **AI 智能助手**：实时政策问答和审核建议

---

## 入口与启动

### 应用入口
| 文件 | 说明 |
|------|------|
| `index.html` | HTML 模板，引入 Tailwind CSS 和 Material Symbols |
| `index.tsx` | React 应用入口，挂载到 `#root` |
| `App.tsx` | 主应用组件，管理视图状态和路由 |

### 启动流程
```
index.html -> index.tsx -> App.tsx -> 各业务组件
```

### 运行命令
```bash
# 开发模式
npm run dev          # 启动 Vite 开发服务器（端口 3000）

# 构建生产版本
npm run build        # 输出到 dist/
npm run preview      # 预览生产构建
```

---

## 对外接口

### API 服务

| 服务 | 文件 | 方法 | 说明 |
|------|------|------|------|
| Gemini AI | `services/geminiService.ts` | `analyzeAuditRisk(content)` | 分析申报材料风险 |
| Gemini AI | `services/geminiService.ts` | `chatWithPolicyAssistant(history, message)` | 政策问答助手 |

### 视图路由

应用使用**视图状态**而非传统路由，通过 `currentView` 状态切换：

| 视图 ID | 组件 | 说明 |
|---------|------|------|
| `dashboard` | Dashboard | 控制台首页 |
| `audit-detail` | AuditReview | 审核详情页 |
| `customer` | CustomerManagement | 客户管理 |
| `contract` | ContractManagement | 合同管理 |
| `project` | ProjectManagement | 项目管理 |
| `timesheet` | TimeManagement | 工时管理 |
| `finance` | FinanceManagement | 财务管理 |
| `data` | DataSourceMonitoring | 数据源监控 |
| `policy` | PolicyTracking | 政策追踪 |

---

## 关键依赖与配置

### 核心依赖
```json
{
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "@google/genai": "^1.35.0",
  "recharts": "^3.6.0"
}
```

### Vite 配置 (`vite.config.ts`)
- **开发服务器**：`0.0.0.0:3000`
- **路径别名**：`@` -> 项目根目录
- **环境变量注入**：`GEMINI_API_KEY` 注入为 `process.env.API_KEY`

### TypeScript 配置
- **目标**：ES2022
- **模块解析**：bundler
- **JSX**：react-jsx
- **路径映射**：`@/*` -> `./`

### 样式配置
- **框架**：Tailwind CSS (CDN)
- **主题色**：Primary `#2563eb` (Blue-600)
- **字体**：Public Sans + Noto Sans SC

---

## 数据模型

### 类型定义 (`types.ts`)

```typescript
// 审核项目
interface AuditItem {
  id: string;
  title: string;
  applicant: string;
  date: string;
  status: AuditStatus;
  riskScore: number;
  amount: number;
  category: string;
}

// 风险因子
interface RiskFactor {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  suggestion: string;
}

// 聊天消息
interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

// 合同信息
interface ContractItem {
  id: string;
  name: string;
  clientName: string;
  clientInitial: string;
  clientStyle: 'blue' | 'orange' | 'green';
  amount: number;
  date: string;
  status: ContractStatus;
}

// 客户信息
interface CustomerItem {
  id: string;
  name: string;
  industry: string;
  location: string;
  code: string;
  status: 'cooperating' | 'following' | 'potential';
  policyCount: number;
  lastContact: string;
  tags: string[];
  stats?: { rdRatio: string; patents: string; };
  aiSummary?: string[];
  policyRecommendations?: Array<{title: string; match: number; maxAmount: string;}>;
}
```

### Mock 数据 (`constants.ts`)
| 常量 | 内容 |
|------|------|
| `RECENT_AUDITS` | 最近审核列表 |
| `MOCK_RISKS` | 模拟风险因子 |
| `TREND_DATA` | 图表趋势数据 |
| `AUDIT_CONTENT` | 模拟申报材料内容 |
| `MOCK_CONTRACTS` | 模拟合同数据 |
| `MOCK_CUSTOMERS` | 模拟客户数据 |

---

## 组件结构

### 核心组件

| 组件 | 文件 | 职责 |
|------|------|------|
| `App` | `App.tsx` | 主应用容器，管理视图状态 |
| `Sidebar` | `components/Sidebar.tsx` | 侧边栏导航菜单 |
| `Dashboard` | `components/Dashboard.tsx` | 控制台首页，统计卡片 + 趋势图 + 待办列表 |
| `AuditReview` | `components/AuditReview.tsx` | 审核详情，左侧文档 + 右侧 AI 分析 |
| `AIChat` | `components/AIChat.tsx` | 浮动 AI 助手对话框 |

### 业务组件

| 组件 | 说明 |
|------|------|
| `CustomerManagement` | 客户管理（列表、详情、AI 摘要、政策推荐） |
| `ContractManagement` | 合同管理（状态、金额、客户） |
| `ProjectManagement` | 项目管理 |
| `TimeManagement` | 工时管理 |
| `FinanceManagement` | 财务管理 |
| `DataSourceMonitoring` | 数据源监控 |
| `PolicyTracking` | 政策追踪 |

---

## AI 集成详情

### Gemini 服务 (`services/geminiService.ts`)

#### 1. 风险分析
```typescript
analyzeAuditRisk(content: string): Promise<string>
```
- **模型**：`gemini-3-flash-preview`
- **输入**：申报材料文本
- **输出**：JSON `{summary: string, score: number}`
- **评分范围**：0-100（分数越高风险越大）

#### 2. 政策助手
```typescript
chatWithPolicyAssistant(
  history: Array<{role: string, parts: Array<{text: string}>}>,
  message: string
): Promise<string>
```
- **模型**：`gemini-3-flash-preview`
- **系统指令**："You are 'Policy Connect AI', a helpful assistant for government audit officers..."
- **语言**：中文

### AI 配置
```typescript
// 环境变量注入
process.env.API_KEY        // Gemini API Key
process.env.GEMINI_API_KEY // 别名
```

---

## 测试与质量

> 当前状态：**无测试覆盖**

### 建议补充

1. **单元测试**（Vitest + React Testing Library）
   - [ ] `Dashboard` 组件渲染测试
   - [ ] `AuditReview` AI 分析交互测试
   - [ ] `AIChat` 消息发送测试

2. **Mock 测试**
   - [ ] Mock Gemini API 响应
   - [ ] 测试错误处理和降级

3. **E2E 测试**（Playwright）
   - [ ] 完整审核流程测试
   - [ ] AI 助手对话测试

---

## 常见问题 (FAQ)

### Q1: AI 分析不工作？
**A**: 检查 `.env.local` 中是否正确配置 `GEMINI_API_KEY`，以及 Vite 配置是否正确注入环境变量。

### Q2: 生产环境如何保护 API Key？
**A**: 当前方案通过 Vite `define` 注入，仅适合开发。生产环境应通过后端代理调用 Gemini API。

### Q3: 如何添加新的视图页面？
**A**:
1. 在 `components/` 下创建新组件
2. 在 `App.tsx` 的 `renderContent()` 中添加 case
3. 在 `Sidebar.tsx` 的 `menuItems` 中添加菜单项

### Q4: 样式如何自定义？
**A**: 修改 `index.html` 中的 `tailwind.config` 对象，或使用 Tailwind 类名直接在组件中编写。

---

## 相关文件清单

```
政策通-智能审核系统/
├── index.html                 # HTML 模板
├── index.tsx                  # 应用入口
├── App.tsx                    # 主应用组件
├── types.ts                   # 类型定义
├── constants.ts               # Mock 数据
├── vite.config.ts             # Vite 配置
├── tsconfig.json              # TypeScript 配置
├── package.json               # 依赖管理
├── components/
│   ├── Sidebar.tsx            # 侧边导航
│   ├── Dashboard.tsx          # 控制台
│   ├── AuditReview.tsx        # 审核详情
│   ├── AIChat.tsx             # AI 助手
│   ├── DataSourceMonitoring.tsx
│   ├── ContractManagement.tsx
│   ├── ProjectManagement.tsx
│   ├── CustomerManagement.tsx
│   ├── TimeManagement.tsx
│   ├── PolicyTracking.tsx
│   └── FinanceManagement.tsx
└── services/
    └── geminiService.ts       # AI 服务
```

---

## 下一步优化建议

### 优先级 P0
- [ ] 添加环境变量校验，启动时检查 API Key
- [ ] 完善 AI 调用错误处理和用户提示

### 优先级 P1
- [ ] 添加全局加载状态管理
- [ ] 优化移动端响应式布局
- [ ] 统一使用 `@/` 路径别名

### 优先级 P2
- [ ] 引入状态管理库（Zustand/Jotai）
- [ ] 添加单元测试和 E2E 测试
- [ ] 实现后端 API 对接

---

**文档维护**：如有架构变更，请及时更新本文档。
