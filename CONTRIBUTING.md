# 贡献指南

感谢你考虑为 AI 视频博客生成器做出贡献！

## 如何贡献

### 报告问题

如果你发现了 bug 或有功能建议：

1. 在 GitHub Issues 中搜索是否已有类似问题
2. 如果没有，创建一个新的 Issue
3. 清楚地描述问题或建议
4. 如果是 bug，请提供复现步骤

### 提交代码

1. Fork 这个仓库
2. 创建你的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m '添加某个功能'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建一个 Pull Request

### 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 使用有意义的变量和函数名
- 添加必要的注释
- 确保代码通过所有测试

### 提交信息规范

使用清晰的提交信息：

- `feat: 添加新功能`
- `fix: 修复 bug`
- `docs: 更新文档`
- `style: 代码格式调整`
- `refactor: 重构代码`
- `test: 添加测试`
- `chore: 构建或工具相关`

## 开发环境设置

1. 克隆仓库
2. 安装依赖：`npm install`
3. 配置环境变量：复制 `.env.example` 到 `.env`
4. 初始化数据库：`npm run db:push`
5. 启动开发服务器：`npm run dev`

## 测试

在提交 PR 之前，请确保：

- 代码通过 TypeScript 检查：`npx tsc --noEmit`
- 代码通过 ESLint 检查：`npm run lint`
- 测试所有功能是否正常工作

## 需要帮助？

如果你有任何问题，可以：

- 查看项目文档
- 在 Issues 中提问
- 联系维护者

再次感谢你的贡献！🎉
