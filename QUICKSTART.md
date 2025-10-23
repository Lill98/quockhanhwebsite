# ⚡ Quick Start Guide

Hướng dẫn nhanh để chạy website Quốc Khánh 2/9 trong 5 phút!

## 🚀 Setup Nhanh

### 1. Clone & Install (2 phút)

```bash
# Clone repository (hoặc cd vào thư mục đã có)
cd aithucchien

# Install tất cả dependencies
npm run install:all
```

### 2. Run Development (1 phút)

```bash
# Chạy cả frontend và backend
npm run dev
```

Truy cập:
- 🌐 Frontend: http://localhost:5173
- 🔌 Backend API: http://localhost:3000

### 3. Build Production (1 phút)

```bash
# Build toàn bộ project
npm run build

# Start production server
npm start
```

Website sẽ chạy tại: http://localhost:3000

## 🌐 Deploy Lên Railway

### Cách Nhanh Nhất (3 phút)

1. **Push code lên GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Deploy trên Railway:**
- Vào [railway.app](https://railway.app)
- Login với GitHub
- Click "New Project" → "Deploy from GitHub repo"
- Chọn repository → Deploy!

3. **Done!** Railway tự động:
   - Install dependencies
   - Build frontend & backend
   - Deploy và cấp domain

## 📱 Test Responsive

Mở Chrome DevTools (F12) và test:
- 📱 Mobile: 375px
- 💻 Tablet: 768px
- 🖥️ Desktop: 1920px

## 🎨 Tùy Chỉnh

### Thay đổi màu sắc

Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  'vietnam-red': '#DA251D',  // Màu đỏ cờ
  'vietnam-yellow': '#FFCD00', // Màu vàng sao
}
```

### Thay đổi nội dung

Sửa API responses trong `backend/src/server.ts`

### Thêm trang mới

1. Tạo file trong `frontend/src/pages/NewPage.tsx`
2. Thêm route trong `frontend/src/App.tsx`
3. Thêm link trong `frontend/src/components/Navbar.tsx`

## 🐛 Gặp Lỗi?

### Port đã được sử dụng
```bash
# Kill process đang dùng port 3000
# Linux/Mac:
kill -9 $(lsof -ti:3000)

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies lỗi
```bash
# Xóa node_modules và cài lại
rm -rf node_modules */node_modules
npm run install:all
```

### Build lỗi
```bash
# Clean và build lại
rm -rf */dist */build
npm run build
```

## 📖 Tài Liệu Đầy Đủ

- 📘 [README.md](README.md) - Tài liệu chi tiết
- 🚀 [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - Hướng dẫn deploy

## ✅ Checklist

- [ ] Đã install dependencies
- [ ] Dev server chạy được
- [ ] Tất cả trang load được
- [ ] API endpoints hoạt động
- [ ] Responsive trên mobile
- [ ] Build production thành công
- [ ] Ready to deploy!

---

**Chúc bạn thành công! 🎉🇻🇳**

