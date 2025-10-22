# 🎬 AI 视频博客生成器 (AI Video Blog Maker)

一个基于 AI 的视频博客制作工具，只需输入主题，即可自动生成脚本、语音和视频。

## ✨ 功能特性

- 🤖 **AI 脚本生成**：使用 OpenAI GPT 根据主题自动生成博客脚本
- 🎙️ **语音合成**：使用 OpenAI TTS 将脚本转换为自然语音
- 📝 **自动字幕**：根据脚本和音频时长自动生成同步字幕
- 🎥 **视频合成**：将背景图、语音和字幕合成为完整视频
- 📱 **现代化界面**：响应式设计，支持深色模式
- 💾 **项目管理**：自动保存项目状态，支持查看历史

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn
- FFmpeg（用于视频处理）

### 安装步骤

1. **克隆仓库**

```bash
git clone <repository-url>
cd ai-video-blog-maker
```

2. **安装依赖**

```bash
npm install
```

3. **配置环境变量**

复制 `.env.example` 为 `.env` 并填入你的 OpenAI API 密钥：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY="your-openai-api-key-here"
```

4. **初始化数据库**

```bash
npx prisma generate
npx prisma db push
```

5. **启动开发服务器**

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 开始使用！

## 📖 使用指南

### 基本流程

1. **输入主题**
   - 在首页输入视频主题（例如："如何在周末恢复精力"）
   - 点击"生成脚本"按钮

2. **编辑脚本**
   - AI 会自动生成 300-600 字的博客脚本
   - 可以手动编辑修改脚本内容
   - 支持重新生成脚本

3. **上传背景图**
   - 上传一张图片作为视频背景
   - 建议尺寸：1920x1080 (16:9)
   - 支持 JPG、PNG 格式

4. **生成视频**
   - 系统自动执行以下步骤：
     - 生成 AI 语音（TTS）
     - 生成同步字幕
     - 合成最终视频

5. **下载分享**
   - 在线播放生成的视频
   - 下载视频到本地
   - 分享视频链接

## 🏗️ 技术架构

### 技术栈

- **前端框架**: Next.js 14 (App Router)
- **UI 样式**: Tailwind CSS
- **状态管理**: Zustand
- **类型系统**: TypeScript
- **数据库**: SQLite + Prisma ORM
- **AI 服务**: OpenAI GPT-4 & TTS
- **视频处理**: FFmpeg
- **文件处理**: Sharp, Multer

### 项目结构

```
.
├── app/
│   ├── api/              # API 路由
│   │   ├── script/       # 脚本生成相关
│   │   ├── upload/       # 文件上传
│   │   ├── audio/        # 语音生成
│   │   ├── subtitle/     # 字幕生成
│   │   ├── video/        # 视频合成
│   │   └── project/      # 项目管理
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 首页
├── components/           # React 组件
│   ├── TopicInput.tsx    # 主题输入
│   ├── ScriptEditor.tsx  # 脚本编辑器
│   ├── ImageUpload.tsx   # 图片上传
│   ├── VideoGenerator.tsx # 视频生成
│   └── VideoPlayer.tsx   # 视频播放器
├── lib/
│   ├── services/         # 业务逻辑服务
│   │   ├── openai.service.ts    # OpenAI 集成
│   │   ├── subtitle.service.ts  # 字幕生成
│   │   └── video.service.ts     # 视频合成
│   ├── prisma.ts         # Prisma 客户端
│   ├── store.ts          # Zustand 状态管理
│   └── upload.ts         # 文件上传工具
├── prisma/
│   └── schema.prisma     # 数据库模型
└── public/
    └── uploads/          # 上传文件存储
        ├── images/
        ├── audio/
        ├── subtitles/
        └── videos/
```

## 🔧 API 接口

### 1. 生成脚本

```
POST /api/script/generate
Body: { topic: string }
Response: { id: string, script: string }
```

### 2. 保存脚本

```
POST /api/script/save
Body: { id: string, script: string }
Response: { success: boolean, project: Project }
```

### 3. 上传图片

```
POST /api/upload/image
Form-Data: { file: File, projectId: string }
Response: { imageUrl: string }
```

### 4. 生成语音

```
POST /api/audio/generate
Body: { projectId: string, script: string, voice?: string }
Response: { audioUrl: string, duration: number }
```

### 5. 生成字幕

```
POST /api/subtitle/generate
Body: { projectId: string, script: string, audioDuration: number }
Response: { srtUrl: string }
```

### 6. 合成视频

```
POST /api/video/generate
Body: { projectId: string }
Response: { videoUrl: string }
```

## 🎨 自定义配置

### 修改 TTS 声音

在 `components/VideoGenerator.tsx` 中修改 `voice` 参数：

```typescript
voice: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer'
```

### 修改视频分辨率

在 `lib/services/video.service.ts` 中修改 FFmpeg 参数。

### 修改字幕样式

在 `lib/services/video.service.ts` 中修改 `subtitles` filter 的样式参数。

## 🚀 部署

### Vercel 部署

1. 安装 Vercel CLI：

```bash
npm install -g vercel
```

2. 部署：

```bash
vercel
```

3. 配置环境变量：
   - 在 Vercel Dashboard 中添加 `OPENAI_API_KEY`

### Docker 部署

```bash
# 构建镜像
docker build -t ai-video-blog-maker .

# 运行容器
docker run -p 3000:3000 -e OPENAI_API_KEY=your-key ai-video-blog-maker
```

## 📝 注意事项

1. **OpenAI API 密钥**
   - 需要有效的 OpenAI API 密钥
   - 使用 GPT-4 和 TTS 会产生费用

2. **FFmpeg 依赖**
   - 项目依赖 FFmpeg 进行视频处理
   - 确保系统已安装 FFmpeg 或使用 ffmpeg-static

3. **文件存储**
   - 默认使用本地存储
   - 生产环境建议使用云存储（S3、OSS、R2 等）

4. **性能优化**
   - 视频生成是 CPU 密集型操作
   - 建议使用队列系统处理大量请求

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [Next.js](https://nextjs.org/)
- [OpenAI](https://openai.com/)
- [FFmpeg](https://ffmpeg.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Happy Creating! 🎬**
