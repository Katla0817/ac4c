#!/bin/bash

# RNA ac4C预测系统部署脚本
# 适用于宝塔面板和阿里云

echo "开始部署RNA ac4C预测系统..."

# 1. 构建前端
echo "构建前端..."
cd frontend
npm install
npm run build
cd ..

# 2. 创建部署目录
echo "创建部署目录..."
mkdir -p /www/wwwroot/rna-predict
mkdir -p /www/wwwroot/rna-predict/static
mkdir -p /www/wwwroot/rna-predict/api

# 3. 复制前端文件
echo "复制前端文件..."
cp -r frontend/build/* /www/wwwroot/rna-predict/static/

# 4. 复制后端文件
echo "复制后端文件..."
cp -r backend/* /www/wwwroot/rna-predict/api/
cd /www/wwwroot/rna-predict/api

# 5. 安装Python依赖
echo "安装Python依赖..."
pip3 install -r requirements.txt

# 6. 创建systemd服务文件
echo "创建系统服务..."
cat > /etc/systemd/system/rna-api.service << EOF
[Unit]
Description=RNA ac4C Prediction API
After=network.target

[Service]
Type=simple
User=www
Group=www
WorkingDirectory=/www/wwwroot/rna-predict/api/models
Environment=PATH=/usr/bin:/usr/local/bin
ExecStart=/usr/local/bin/gunicorn -c /www/wwwroot/rna-predict/api/gunicorn.conf.py web_api:app
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# 7. 启动服务
echo "启动API服务..."
systemctl daemon-reload
systemctl enable rna-api
systemctl start rna-api

# 8. 创建Nginx配置
echo "创建Nginx配置..."
cat > /www/server/panel/vhost/nginx/rna-predict.conf << EOF
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名
    
    # 前端静态文件
    location / {
        root /www/wwwroot/rna-predict/static;
        index index.html index.htm;
        try_files \$uri \$uri/ /index.html;
    }
    
    # API代理
    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # 健康检查
    location /health {
        proxy_pass http://127.0.0.1:5000/api/health;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

echo "部署完成！"
echo "请执行以下步骤："
echo "1. 在宝塔面板中添加站点"
echo "2. 配置SSL证书（推荐）"
echo "3. 检查服务状态: systemctl status rna-api"
echo "4. 访问网站测试功能" 