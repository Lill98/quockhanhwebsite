# 🚀 Hướng Dẫn Deploy Lên Railway.com

Tài liệu hướng dẫn chi tiết từng bước để deploy website Quốc Khánh 2/9 lên Railway.com.

## 📋 Yêu Cầu

- Tài khoản GitHub
- Tài khoản Railway.com (miễn phí)
- Code đã được push lên GitHub repository

## 🎯 Bước 1: Chuẩn Bị Repository

### 1.1. Tạo Repository GitHub

```bash
# Khởi tạo git (nếu chưa có)
git init

# Add tất cả files
git add .

# Commit
git commit -m "Initial commit: Vietnam National Day website"

# Tạo repository trên GitHub và push
git remote add origin https://github.com/username/vietnam-national-day.git
git branch -M main
git push -u origin main
```

### 1.2. Kiểm Tra Files Cần Thiết

Đảm bảo các files sau đã có trong repository:
- ✅ `package.json` (root level)
- ✅ `railway.json`
- ✅ `nixpacks.toml`
- ✅ `Procfile`
- ✅ `.gitignore`

## 🌐 Bước 2: Tạo Project Trên Railway

### 2.1. Đăng Nhập Railway

1. Truy cập [railway.app](https://railway.app)
2. Click **"Login"** và đăng nhập bằng GitHub
3. Cấp quyền cho Railway truy cập GitHub repositories

### 2.2. Tạo Project Mới

1. Vào [Railway Dashboard](https://railway.app/dashboard)
2. Click **"New Project"**
3. Chọn **"Deploy from GitHub repo"**
4. Tìm và chọn repository của bạn
5. Click **"Deploy Now"**

## ⚙️ Bước 3: Cấu Hình Project

### 3.1. Cấu Hình Environment Variables

1. Trong Railway Dashboard, click vào project vừa tạo
2. Vào tab **"Variables"**
3. Thêm các biến môi trường:

```
NODE_ENV=production
PORT=3000
```

**Lưu ý:** Railway tự động set PORT, nhưng backend của chúng ta có fallback là 3000.

### 3.2. Cấu Hình Build Settings (Tự động)

Railway sẽ tự động detect và sử dụng:
- `nixpacks.toml` để build
- `Procfile` để start app
- `railway.json` cho các cấu hình khác

Các lệnh sẽ được chạy tự động:
```bash
npm run install:all  # Install dependencies
npm run build        # Build frontend + backend
npm start            # Start production server
```

## 🔍 Bước 4: Theo Dõi Deployment

### 4.1. Xem Logs

1. Trong Railway Dashboard
2. Tab **"Deployments"**
3. Click vào deployment đang chạy
4. Xem logs để theo dõi quá trình build

### 4.2. Các Giai Đoạn Deploy

```
1. ⏳ Fetching code from GitHub
2. 📦 Installing dependencies
3. 🏗️  Building frontend (Vite)
4. 🏗️  Building backend (TypeScript)
5. 🚀 Starting server
6. ✅ Deployment successful
```

## 🌍 Bước 5: Truy Cập Website

### 5.1. Lấy URL

1. Trong Railway Dashboard
2. Tab **"Settings"**
3. Section **"Domains"**
4. Copy URL (dạng: `https://your-app.up.railway.app`)

### 5.2. Custom Domain (Tùy chọn)

1. Trong **"Domains"** section
2. Click **"Add Custom Domain"**
3. Nhập domain của bạn
4. Cấu hình DNS theo hướng dẫn Railway

## 🔄 Bước 6: Auto Deploy

Railway tự động deploy lại khi có code mới:

```bash
# Thay đổi code
git add .
git commit -m "Update content"
git push origin main

# Railway sẽ tự động:
# 1. Detect new commit
# 2. Pull latest code
# 3. Build & deploy
```

## 🛠️ Troubleshooting

### Lỗi Build Failed

```bash
# Check logs in Railway Dashboard
# Common issues:
1. Missing dependencies -> Check package.json
2. Build script error -> Check npm run build locally
3. TypeScript errors -> Run npm run build:backend locally
```

### Lỗi Start Failed

```bash
# Check:
1. PORT environment variable
2. Start command in package.json
3. Server logs in Railway
```

### Website 502/503 Error

```bash
# Possible causes:
1. Server not listening on correct PORT
2. Build artifacts missing
3. Backend crash -> Check logs
```

## 📊 Giám Sát & Monitoring

### Railway Dashboard Metrics

1. **Usage**: CPU, Memory, Network
2. **Deployments**: History & logs
3. **Metrics**: Response time, errors

### Health Check

Tạo endpoint health check trong `backend/src/server.ts`:

```typescript
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
```

## 💰 Chi Phí

Railway cung cấp:
- **Hobby Plan**: $5/month credit miễn phí
- **Developer Plan**: $5/month/service sau khi hết credit

Ước tính cho project này:
- ~$0.50-1/month (traffic thấp)
- ~$3-5/month (traffic trung bình)

## 🔐 Bảo Mật

### Environment Variables

- ✅ Không commit `.env` files
- ✅ Sử dụng Railway Variables cho sensitive data
- ✅ Enable HTTPS (Railway tự động)

### CORS Configuration

Backend đã cấu hình CORS, nhưng nên giới hạn origins trong production:

```typescript
// backend/src/server.ts
app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));
```

## 🎉 Hoàn Thành!

Website đã sẵn sàng tại: `https://your-app.up.railway.app`

### Checklist

- ✅ Website accessible
- ✅ All pages loading correctly
- ✅ API endpoints working
- ✅ Responsive on mobile
- ✅ No console errors
- ✅ Fast load times

## 📚 Tài Liệu Tham Khảo

- [Railway Docs](https://docs.railway.app)
- [Nixpacks](https://nixpacks.com/docs)
- [Node.js Deployment Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)

## 🆘 Hỗ Trợ

Nếu gặp vấn đề:
1. Check Railway logs
2. Review this guide
3. Visit [Railway Discord](https://discord.gg/railway)
4. Check GitHub Issues

---

**Chúc bạn deploy thành công! 🚀🇻🇳**

