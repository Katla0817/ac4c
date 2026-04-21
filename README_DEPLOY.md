# RNA ac4C预测系统部署指南

## 项目概述

这是一个基于深度学习的RNA ac4C位点预测系统，包含前端React应用和后端Flask API。

**注意：** 本项目使用 `backend/models/web_api.py` 作为主要的API服务文件。

## 部署架构

```
前端静态文件 (Nginx) ←→ 后端API服务 (Gunicorn + Flask)
```

## 部署步骤

### 1. 环境准备

#### 在阿里云ECS上安装宝塔面板

```bash
# CentOS 7
yum install -y wget && wget -O install.sh http://download.bt.cn/install/install_6.0.sh && sh install.sh

# Ubuntu/Debian
wget -O install.sh http://download.bt.cn/install/install-ubuntu_6.0.sh && sudo bash install.sh
```

#### 安装必要软件

在宝塔面板中安装：
- Nginx 1.20+
- Python 3.8+
- Node.js 16+

### 2. 项目部署

#### 方式一：使用自动化脚本

```bash
# 上传项目文件到服务器
git clone <your-repo-url>
cd academic-web-project

# 给脚本执行权限
chmod +x deploy.sh

# 执行部署脚本
./deploy.sh
```

#### 方式二：手动部署

##### 2.1 构建前端

```bash
cd frontend
npm install
npm run build
```

##### 2.2 创建部署目录

```bash
mkdir -p /www/wwwroot/rna-predict
mkdir -p /www/wwwroot/rna-predict/static
mkdir -p /www/wwwroot/rna-predict/api
```

##### 2.3 复制文件

```bash
# 复制前端文件
cp -r frontend/build/* /www/wwwroot/rna-predict/static/

# 复制后端文件
cp -r backend/* /www/wwwroot/rna-predict/api/
```

##### 2.4 安装Python依赖

```bash
cd /www/wwwroot/rna-predict/api
pip3 install -r requirements.txt
```

### 3. 配置服务

#### 3.1 创建systemd服务

```bash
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
```

#### 3.2 启动服务

```bash
systemctl daemon-reload
systemctl enable rna-api
systemctl start rna-api
```

#### 3.3 检查服务状态

```bash
systemctl status rna-api
```

### 4. 配置Nginx

#### 4.1 在宝塔面板中添加站点

1. 登录宝塔面板
2. 点击"网站" → "添加站点"
3. 域名：填写你的域名（如：rna-predict.yourdomain.com）
4. 根目录：/www/wwwroot/rna-predict/static

#### 4.2 配置Nginx反向代理

在站点设置中添加以下配置：

```nginx
# 前端静态文件
location / {
    root /www/wwwroot/rna-predict/static;
    index index.html index.htm;
    try_files $uri $uri/ /index.html;
}

# API代理
location /api/ {
    proxy_pass http://127.0.0.1:5000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_connect_timeout 60s;
    proxy_send_timeout 60s;
    proxy_read_timeout 60s;
}

# 健康检查
location /health {
    proxy_pass http://127.0.0.1:5000/api/health;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

### 5. 配置SSL证书

#### 5.1 在宝塔面板中申请SSL证书

1. 在站点设置中点击"SSL"
2. 选择"Let's Encrypt"免费证书
3. 填写邮箱地址
4. 点击申请

#### 5.2 强制HTTPS

在SSL设置中开启"强制HTTPS"

### 6. 环境变量配置

#### 6.1 前端环境变量

创建 `.env.production` 文件：

```bash
REACT_APP_API_URL=https://your-domain.com
```

#### 6.2 重新构建前端

```bash
cd frontend
npm run build
cp -r build/* /www/wwwroot/rna-predict/static/
```

### 7. 测试部署

#### 7.1 检查服务状态

```bash
# 检查API服务
systemctl status rna-api

# 检查Nginx
systemctl status nginx

# 查看API日志
journalctl -u rna-api -f
```

#### 7.2 测试API接口

```bash
# 健康检查
curl http://your-domain.com/health

# 测试预测接口
curl -X POST http://your-domain.com/api/predict \
  -H "Content-Type: application/json" \
  -d '{"sequence": "AUGCUUACGGAU"}'
```

#### 7.3 访问网站

在浏览器中访问：`https://your-domain.com`

## 维护和监控

### 1. 日志查看

```bash
# API服务日志
journalctl -u rna-api -f

# Nginx访问日志
tail -f /www/wwwlogs/your-domain.com.log

# Nginx错误日志
tail -f /www/wwwlogs/your-domain.com.error.log
```

### 2. 服务重启

```bash
# 重启API服务
systemctl restart rna-api

# 重启Nginx
systemctl restart nginx
```

### 3. 更新部署

```bash
# 停止服务
systemctl stop rna-api

# 更新代码
git pull

# 重新构建前端
cd frontend
npm run build
cp -r build/* /www/wwwroot/rna-predict/static/

# 更新后端
cp -r backend/* /www/wwwroot/rna-predict/api/

# 重启服务
systemctl start rna-api
```

## 故障排除

### 1. 常见问题

#### API服务无法启动
```bash
# 检查依赖
pip3 list | grep -E "(flask|torch|numpy)"

# 检查模型文件
ls -la /www/wwwroot/rna-predict/api/models/model/resnet/snn.pth

# 查看详细错误
journalctl -u rna-api -n 50
```

#### 前端无法访问API
```bash
# 检查Nginx配置
nginx -t

# 检查防火墙
firewall-cmd --list-all

# 检查端口
netstat -tlnp | grep :5000
```

### 2. 性能优化

#### 启用Gzip压缩
在Nginx配置中添加：
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

#### 配置缓存
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## 安全建议

1. 定期更新系统和依赖包
2. 配置防火墙规则
3. 使用强密码和SSH密钥
4. 定期备份数据
5. 监控系统资源使用情况

## 联系支持

如有问题，请联系：
- 邮箱：1739209610@qq.com
- 项目地址：[GitHub仓库地址] 