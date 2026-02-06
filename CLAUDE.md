# 政策审计系统 (Policy Audit System)

> 最后更新：2026-01-19

## 变更记录 (Changelog)

| 日期 | 版本 | 变更内容 |
|------|------|----------|
| 2026-01-19 | v1.0.0 | 初始化 AI 上下文文档 |

---

## 项目愿景

政策通 - 智能审核系统是一个面向政府政策申报审核的智能化平台，旨在通过 AI 技术提高审核效率、降低合规风险。系统整合了客户管理、项目申报、智能审核、合同管理、财务管理等全流程功能，为政策审核员提供一站式的智能工作台。

### 核心价值
- **AI 智能审核**：基于 Gemini AI 模型自动识别申报材料中的风险点
- **全流程管理**：从客户跟进到项目申报、合同管理、财务核算的闭环管理
- **数据驱动决策**：实时监控数据源、追踪政策变化、生成统计分析报表

---

## 架构总览

### 技术栈
| 类别 | 技术 |
|------|------|
| 前端框架 | React 19.2.3 |
| 开发语言 | TypeScript 5.8.2 |
| 构建工具 | Vite 6.2.0 |
| AI 服务 | Google Gemini (@google/genai) |
| 图表库 | Recharts 3.6.0 |
| 样式方案 | Tailwind CSS (CDN) |
| 图标库 | Material Symbols Outlined |

### 架构特点
- **单页应用 (SPA)**：基于 React 的客户端渲染
- **AI 增强型**：集成 Gemini AI 实现智能风险分析和政策问答
- **模块化设计**：按业务功能划分组件，职责清晰
- **ESM 模块导入**：使用 esm.sh 进行浏览器端模块导入

---

## 模块结构图

```mermaid
graph TD
    ROOT["(根) policy-audit-system<br/>政策审计系统"]
    FRONTEND["政策通-智能审核系统<br/>(前端应用)"]

    ROOT --> FRONTEND

    FRONTEND --> COMP["components/"]
    FRONTEND --> SRV["services/"]
    FRONTEND --> CFG["配置文件"]

    COMP --> DASH["Dashboard.tsx<br/>控制台"]
    COMP --> AUDIT["AuditReview.tsx<br/>审核详情"]
    COMP --> CHAT["AIChat.tsx<br/>AI助手"]
    COMP --> SIDE["Sidebar.tsx<br/>侧边导航"]
    COMP --> OTHER["其他业务组件..."]

    SRV --> GEM["geminiService.ts<br/>AI服务"]

    CFG --> VITE["vite.config.ts"]
    CFG --> TS["tsconfig.json"]
    CFG --> PKG["package.json"]

    click FRONTEND "./政策通-智能审核系统/CLAUDE.md" "查看前端模块文档"
```

---

## 模块索引

| 模块路径 | 职责描述 | 语言 | 状态 |
|----------|----------|------|------|
| [`政策通-智能审核系统/`](./政策通-智能审核系统/) | 政策申报智能审核前端应用 | TypeScript/React | 活跃开发 |

---

## 运行与开发

### 环境要求
- Node.js (推荐 v18+)
- npm 或 yarn

### 快速启动

1. **安装依赖**
   ```bash
   cd 政策通-智能审核系统
   npm install
   ```

2. **配置环境变量**
   创建 `.env.local` 文件：
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```
   访问 http://localhost:3000

4. **构建生产版本**
   ```bash
   npm run build
   npm run preview
   ```

---

## 测试策略

> 当前项目暂无自动化测试配置

### 建议补充
- [ ] 单元测试：使用 Vitest + React Testing Library
- [ ] 组件测试：覆盖核心业务组件（Dashboard, AuditReview, AIChat）
- [ ] E2E 测试：使用 Playwright 验证关键流程
- [ ] AI Mock 测试：模拟 Gemini API 响应进行测试

---

## 编码规范

### TypeScript 配置
- 目标版本：ES2022
- 模块系统：ESNext
- JSX 模式：react-jsx
- 路径别名：`@/*` 映射到项目根目录

### 代码风格
- 使用函数式组件 + Hooks
- 接口（Interface）定义类型
- 统一使用单引号或双引号（当前项目混用，建议统一）

---

## AI 使用指引

### Gemini AI 集成

本项目使用 Google Gemini AI 提供以下智能功能：

1. **风险分析** (`analyzeAuditRisk`)
   - 模型：`gemini-3-flash-preview`
   - 功能：分析申报材料内容，识别预算合规性、逻辑一致性等风险
   - 返回：JSON 格式的 `{summary: string, score: number}`

2. **智能助手** (`chatWithPolicyAssistant`)
   - 模型：`gemini-3-flash-preview`
   - 功能：政策知识问答、审核建议提供
   - 语言：中文

### API 密钥配置
- 在 `vite.config.ts` 中通过 `define` 注入环境变量
- 生产环境需使用后端代理避免密钥泄露

---

## 数据模型

### 核心类型定义

| 类型 | 文件位置 | 描述 |
|------|----------|------|
| `AuditItem` | `types.ts` | 审核项目基础信息 |
| `AuditStatus` | `types.ts` | 审核状态枚举 |
| `RiskFactor` | `types.ts` | 风险因子定义 |
| `ChatMessage` | `types.ts` | 聊天消息 |
| `ContractItem` | `types.ts` | 合同信息 |
| `CustomerItem` | `types.ts` | 客户信息 |

---

## 忽略规则

项目使用以下忽略模式（来自 `.gitignore`）：
```
node_modules/
*.zip
*.log
.DS_Store
dist/
.env
.env.local
```

---

## 相关文件

### 根目录文件
| 文件 | 说明 |
|------|------|
| `architecture_diagram.html` | 架构图 HTML 版本 |
| `architecture_diagram.png` | 架构图图片 |
| `智能化项目申报辅助系统解决方案.docx` | 项目方案文档 |
| `问题回复.docx` | 问题回复文档 |

---

## 下一步建议

### 短期优化
1. 添加测试框架配置
2. 统一代码风格（ESLint + Prettier）
3. 完善 AI 错误处理和降级方案
4. 添加加载状态和骨架屏

### 中期规划
1. 后端 API 集成（当前使用 Mock 数据）
2. 用户认证和权限管理
3. 数据持久化方案
4. 部署 CI/CD 流程

---

**文档维护**：如需更新本文档，请在"变更记录"中添加新的条目。
