# pi-vs-as

pi-agent-core vs agentscope 对比项目

## 简介

本项目使用 [@mariozechner/pi-agent-core](https://www.npmjs.com/package/@mariozechner/pi-agent-core) 库构建 AI Agent 应用。

## 安装依赖

```bash
npm install
```

## 运行代码

### 单次运行

```bash
npm start
```

### 编译构建

将 TypeScript 编译为 JavaScript：

```bash
npm run build
```

编译后的文件位于 `dist/` 目录。

## 配置

项目使用 `.env` 文件配置环境变量：

```
DASHSCOPE_API_KEY=your_api_key_here
```

## 使用的库

### @mariozechner/pi-agent-core

- **NPM**: https://www.npmjs.com/package/@mariozechner/pi-agent-core
- **功能**: 用于构建 AI Agent 的核心库
- **主要特性**:
  - Agent 状态管理
  - 消息订阅机制
  - 支持多种模型（OpenAI、阿里云百炼等）

## 项目结构

```
.
├── src/
│   └── index.ts          # 主入口文件
├── dist/                 # 编译输出目录
├── .env                  # 环境变量配置
├── package.json          # 项目配置
└── tsconfig.json         # TypeScript 配置
```
