# API 文档

完整的 API 接口文档。

## 基础信息

- **Base URL**: `http://localhost:3000` (开发环境)
- **Content-Type**: `application/json`
- **认证**: 暂无需要（开发版本）

## 接口列表

### 1. 健康检查

**端点**: `GET /api/health`

**描述**: 检查 API 服务和数据库连接状态

**响应示例**:
```json
{
  "status": "healthy",
  "timestamp": "2025-10-22T12:00:00.000Z",
  "database": "connected"
}
```

---

### 2. 生成脚本

**端点**: `POST /api/script/generate`

**描述**: 根据主题生成博客脚本

**请求体**:
```json
{
  "topic": "如何在周末恢复精力"
}
```

**响应示例**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "script": "大家好，今天我们来聊聊如何在周末有效地恢复精力..."
}
```

**错误响应**:
```json
{
  "error": "Topic is required"
}
```

---

### 3. 保存脚本

**端点**: `POST /api/script/save`

**描述**: 保存或更新项目的脚本内容

**请求体**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "script": "修改后的脚本内容..."
}
```

**响应示例**:
```json
{
  "success": true,
  "project": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "topic": "如何在周末恢复精力",
    "script": "修改后的脚本内容...",
    "status": "draft",
    ...
  }
}
```

---

### 4. 上传图片

**端点**: `POST /api/upload/image`

**描述**: 上传视频背景图片

**请求**: `multipart/form-data`

**表单字段**:
- `file`: 图片文件 (required)
- `projectId`: 项目 ID (required)

**响应示例**:
```json
{
  "imageUrl": "/uploads/images/550e8400-e29b-41d4-a716-446655440000.jpg"
}
```

---

### 5. 生成语音

**端点**: `POST /api/audio/generate`

**描述**: 使用 OpenAI TTS 将脚本转换为语音

**请求体**:
```json
{
  "projectId": "550e8400-e29b-41d4-a716-446655440000",
  "script": "要转换的脚本内容...",
  "voice": "alloy"
}
```

**Voice 选项**: `alloy`, `echo`, `fable`, `onyx`, `nova`, `shimmer`

**响应示例**:
```json
{
  "audioUrl": "/uploads/audio/550e8400-e29b-41d4-a716-446655440000.mp3",
  "duration": 45.6
}
```

---

### 6. 生成字幕

**端点**: `POST /api/subtitle/generate`

**描述**: 根据脚本和音频时长生成 SRT 字幕文件

**请求体**:
```json
{
  "projectId": "550e8400-e29b-41d4-a716-446655440000",
  "script": "脚本内容...",
  "audioDuration": 45.6
}
```

**响应示例**:
```json
{
  "srtUrl": "/uploads/subtitles/550e8400-e29b-41d4-a716-446655440000.srt"
}
```

---

### 7. 生成视频

**端点**: `POST /api/video/generate`

**描述**: 将图片、音频和字幕合成为完整视频

**请求体**:
```json
{
  "projectId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**响应示例**:
```json
{
  "videoUrl": "/uploads/videos/550e8400-e29b-41d4-a716-446655440000.mp4"
}
```

**注意**: 此接口可能需要较长时间处理（30-120秒）

---

### 8. 获取项目

**端点**: `GET /api/project/{id}`

**描述**: 获取项目的完整信息

**路径参数**:
- `id`: 项目 ID

**响应示例**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "topic": "如何在周末恢复精力",
  "script": "大家好...",
  "imageUrl": "/uploads/images/xxx.jpg",
  "audioUrl": "/uploads/audio/xxx.mp3",
  "srtUrl": "/uploads/subtitles/xxx.srt",
  "videoUrl": "/uploads/videos/xxx.mp4",
  "audioDuration": 45.6,
  "status": "completed",
  "createdAt": "2025-10-22T12:00:00.000Z",
  "updatedAt": "2025-10-22T12:05:00.000Z"
}
```

---

## 状态码

- `200 OK` - 请求成功
- `400 Bad Request` - 请求参数错误
- `404 Not Found` - 资源不存在
- `500 Internal Server Error` - 服务器错误
- `503 Service Unavailable` - 服务不可用

## 项目状态

- `draft` - 草稿（脚本已生成）
- `processing` - 处理中（正在生成视频）
- `completed` - 已完成
- `failed` - 生成失败

## 完整流程示例

```javascript
// 1. 生成脚本
const { id, script } = await fetch('/api/script/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ topic: '如何在周末恢复精力' })
}).then(r => r.json())

// 2. （可选）修改并保存脚本
await fetch('/api/script/save', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id, script: '修改后的脚本' })
})

// 3. 上传图片
const formData = new FormData()
formData.append('file', imageFile)
formData.append('projectId', id)
await fetch('/api/upload/image', {
  method: 'POST',
  body: formData
})

// 4. 生成语音
await fetch('/api/audio/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ projectId: id, script, voice: 'alloy' })
})

// 5. 生成字幕 (自动)

// 6. 生成视频
const { videoUrl } = await fetch('/api/video/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ projectId: id })
}).then(r => r.json())

console.log('视频生成完成:', videoUrl)
```
