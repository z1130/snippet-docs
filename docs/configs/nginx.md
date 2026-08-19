# Nginx

## 常用命令（Windows）

```bash
# 启动
start nginx

# 重启
nginx -s reload

# 保存之后，关闭 Nginx 服务
nginx -s quit

# 强制关闭 Nginx 服务
nginx -s stop
```

## 静态站点 + SPA 路由回退

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html; # 解决 SPA 刷新 404
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## gzip 压缩

```nginx
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
gzip_min_length 1k;
```
