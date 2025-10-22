#!/bin/bash

echo "🎬 AI 视频博客生成器 - 快速设置脚本"
echo "=========================================="
echo ""

if [ ! -f .env ]; then
    echo "📝 创建 .env 文件..."
    cp .env.example .env
    echo "✅ 请编辑 .env 文件并添加你的 OpenAI API 密钥"
else
    echo "✅ .env 文件已存在"
fi

echo ""
echo "📦 安装依赖..."
npm install

echo ""
echo "🗄️ 初始化数据库..."
npx prisma generate
npx prisma db push

echo ""
echo "✅ 设置完成！"
echo ""
echo "运行以下命令启动开发服务器："
echo "  npm run dev"
echo ""
echo "然后访问 http://localhost:3000"
echo ""
