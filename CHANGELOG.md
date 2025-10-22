# 更新日志

所有重要的项目更改都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [0.1.0] - 2025-10-22

### 新增

#### 核心功能
- ✨ AI 脚本生成功能，使用 OpenAI GPT-4
- 🎙️ 文本转语音功能，使用 OpenAI TTS
- 📝 自动字幕生成功能
- 🎥 视频合成功能，使用 FFmpeg
- 📱 现代化响应式 UI，支持深色模式

#### API 接口
- `/api/script/generate` - 生成脚本
- `/api/script/save` - 保存脚本
- `/api/upload/image` - 上传图片
- `/api/audio/generate` - 生成语音
- `/api/subtitle/generate` - 生成字幕
- `/api/video/generate` - 合成视频
- `/api/project/{id}` - 获取项目
- `/api/health` - 健康检查

#### 技术栈
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Zustand (状态管理)
- Prisma + SQLite (数据库)
- FFmpeg (视频处理)

#### 文档
- 📖 完整的 README.md
- 📚 API 文档
- 🤝 贡献指南
- 📄 MIT 许可证

#### 部署
- 🐳 Docker 支持
- ☁️ Vercel 部署配置
- 🚀 快速设置脚本

### 技术细节

- 使用 Next.js 14 App Router 架构
- 集成 OpenAI GPT-4 Mini 用于脚本生成
- 集成 OpenAI TTS-1 用于语音合成
- 使用 FFmpeg 进行视频处理和字幕嵌入
- SQLite 数据库存储项目数据
- 本地文件系统存储上传内容
- 响应式设计，支持移动端和桌面端

### 已知限制

- 视频生成可能需要 30-120 秒
- 单次上传文件大小限制为 10MB
- 需要有效的 OpenAI API 密钥
- 使用本地文件存储（生产环境建议使用云存储）

---

[0.1.0]: https://github.com/your-username/ai-video-blog-maker/releases/tag/v0.1.0
