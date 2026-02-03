#!/bin/bash

# GrowthOS 2026 部署脚本
# 用于部署到阿里云Serverless环境

echo "🚀 开始部署 GrowthOS 2026..."

# 检查是否安装了阿里云CLI
if ! command -v aliyun &> /dev/null; then
    echo "❌ 未找到阿里云CLI，请先安装"
    echo "安装命令: npm install -g @alicloud/fun"
    exit 1
fi

# 检查是否已登录阿里云
echo "🔑 验证阿里云凭证..."
aliyun fc GetAccountInfo > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "❌ 阿里云凭证验证失败，请先配置凭证"
    echo "配置命令: aliyun configure"
    exit 1
fi

# 安装后端依赖
echo "📦 安装后端依赖..."
cd backend
pip install -r requirements.txt -t ./packages
cd ..

# 构建前端
echo "🔨 构建前端应用..."
cd frontend
npm install
npm run build
cd ..

# 部署到阿里云函数计算
echo "☁️  部署到阿里云..."
fun deploy

echo "✅ 部署完成！"
echo "🌐 应用访问地址: "
aliyun fc GetFunction --service-name growthos-service --function-name app \
  --query 'function.httpTrigger[].urlInternet' 2>/dev/null || echo "部署后查看地址"

echo ""
echo "📖 部署后操作建议:"
echo "1. 访问阿里云控制台配置自定义域名"
echo "2. 配置SSL证书以启用HTTPS"
echo "3. 设置监控告警"