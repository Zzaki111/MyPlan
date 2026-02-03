# GrowthOS 2026

个人成长计划追踪 + 小组互助监督 + 知识沉淀共享平台

## 项目概述

GrowthOS 2026 是一个轻量、私密但可协作的成长管理系统，旨在帮助用户：

- 跟踪 2026 年五大维度（AI学习、强身健体、英语学习、家庭运营、思维体系）的行动计划
- 沉淀结构化知识（如读书笔记、决策日志、思维模型）
- 邀请 3–5 位信任的朋友组成“成长小组”，相互可见进度、共享知识库，形成正向激励

## 技术架构

- **前端**: React + Ant Design + Vite
- **后端**: Python Flask + SQLAlchemy
- **部署**: 阿里云 Serverless（函数计算 + 表格存储 + 对象存储）
- **数据库**: SQLite（开发环境）/ MySQL（生产环境）

## 功能特性

### 用户与小组管理
- 用户注册/登录（支持阿里云 RAM SSO 或手机号+验证码）
- 创建或加入“成长小组”（邀请码机制）
- 设置计划项对小组的可见性（默认隐藏，需手动开启）

### 个人成长计划管理
- 按五大维度创建年度目标
- 每个目标下添加多个“行动跟踪项”
- 每日/每周打卡完成状态（支持文字/图片/链接）
- 自动生成周报/月报

### 知识库沉淀与共享
- 创建“知识卡片”（支持 Markdown + 图片）
- 将知识卡片归类到个人知识库
- 选择特定知识库或卡片共享给小组（只读）
- 小组成员可对共享知识点赞、评论

### 协作与激励
- 小组首页展示成员本周完成率排行榜
- 给其他成员发送“鼓励消息”
- 设置“里程碑庆祝”（如连续打卡30天，自动发小组公告）

## 快速开始

### 环境准备

1. 克隆项目
```bash
git clone https://github.com/Zzaki111/MyPlan.git
cd MyPlan
```

2. 安装后端依赖
```bash
cd backend
pip install -r requirements.txt
```

3. 安装前端依赖
```bash
cd ../frontend
npm install
```

4. 配置环境变量
```bash
cd ..
cp .env.example .env
# 编辑 .env 文件填入你的配置
```

### 启动项目

1. 启动后端服务
```bash
cd backend
python app.py
```

2. 启动前端开发服务器
```bash
cd frontend
npm run dev
```

## 部署到阿里云

项目已配置一键部署脚本：

```bash
bash scripts/deploy.sh
```

## API 文档

### 用户相关
- `GET /api/users` - 获取所有用户
- `POST /api/users` - 创建用户
- `POST /api/users/login` - 用户登录
- `POST /api/users/join-group` - 加入小组

### 目标相关
- `GET /api/goals?user_id=:userId` - 获取用户目标
- `POST /api/goals` - 创建目标
- `PUT /api/goals/:id` - 更新目标
- `DELETE /api/goals/:id` - 删除目标
- `PUT /api/goals/:id/toggle-visibility` - 切换目标可见性

### 知识库相关
- `GET /api/knowledge?user_id=:userId` - 获取用户知识卡片
- `GET /api/knowledge?group_id=:groupId` - 获取小组共享知识卡片
- `POST /api/knowledge` - 创建知识卡片
- `PUT /api/knowledge/:id/share` - 设置知识卡片共享状态
- `POST /api/knowledge/:id/interact` - 互动（点赞/评论）

### 小组相关
- `GET /api/groups?user_id=:userId` - 获取用户所在小组
- `POST /api/groups` - 创建小组
- `POST /api/groups/join` - 加入小组
- `GET /api/groups/:id/members` - 获取小组成员
- `GET /api/groups/:id/progress` - 获取小组进度

## 项目结构

```
MyPlan/
├── backend/                 # 后端代码
│   ├── app.py              # 主应用文件
│   ├── models/             # 数据模型
│   ├── services/           # 业务逻辑服务
│   ├── controllers/        # 控制器
│   └── requirements.txt    # Python依赖
├── frontend/               # 前端代码
│   ├── main.jsx            # 入口文件
│   ├── App.jsx             # 主应用组件
│   ├── pages/              # 页面组件
│   ├── components/         # 通用组件
│   ├── styles/             # 样式文件
│   └── package.json        # 前端依赖
├── scripts/                # 脚本文件
│   └── deploy.sh           # 部署脚本
├── .env.example           # 环境变量示例
├── .gitignore
└── README.md
```

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 许可证

MIT License