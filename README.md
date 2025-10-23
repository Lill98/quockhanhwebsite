# 🇻🇳 Website Quốc Khánh 2/9 Việt Nam

Website tổng hợp thông tin về Ngày Quốc khánh Việt Nam - Kỷ niệm ngày Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 2/9/1945.

## ✨ Tính Năng

- 📜 **Lịch sử**: Tìm hiểu về sự kiện lịch sử trọng đại ngày 2/9/1945
- 💡 **Ý nghĩa**: Khám phá ý nghĩa sâu sắc của Ngày Quốc khánh
- 🎊 **Truyền thống**: Các hoạt động và phong tục kỷ niệm
- 📅 **Sự kiện**: Thông tin về các sự kiện kỷ niệm hàng năm
- 📱 **Responsive**: Tối ưu cho cả desktop và mobile
- 🎨 **UI hiện đại**: Giao diện đẹp mắt với TailwindCSS

## 🛠️ Công Nghệ Sử Dụng

### Frontend
- **React 18** - Thư viện UI hiện đại
- **TypeScript** - Type-safe code
- **Vite** - Build tool nhanh chóng
- **TailwindCSS** - Styling framework
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Type-safe backend
- **CORS** - Cross-origin resource sharing

## 📦 Cài Đặt

### Yêu Cầu
- Node.js 18+ 
- npm hoặc yarn

### Cài Đặt Dependencies

```bash
# Cài đặt tất cả dependencies (root, frontend, backend)
npm run install:all

# Hoặc cài đặt từng phần
npm install                    # Root dependencies
cd backend && npm install      # Backend dependencies
cd frontend && npm install     # Frontend dependencies
```

## 🚀 Chạy Development

### Chạy toàn bộ ứng dụng (Frontend + Backend)

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:3000

### Chạy riêng lẻ

```bash
# Chạy backend
npm run dev:backend

# Chạy frontend (terminal mới)
npm run dev:frontend
```

## 🏗️ Build Production

```bash
# Build cả frontend và backend
npm run build

# Hoặc build riêng
npm run build:frontend
npm run build:backend
```

## 🌐 Deploy lên Railway.com

### Bước 1: Chuẩn Bị

1. Đăng ký tài khoản tại [Railway.com](https://railway.app)
2. Cài đặt Railway CLI (tuỳ chọn):
```bash
npm i -g @railway/cli
```

### Bước 2: Deploy

#### Cách 1: Deploy qua GitHub (Khuyến nghị)

1. Push code lên GitHub repository
2. Truy cập [Railway Dashboard](https://railway.app/dashboard)
3. Click **"New Project"**
4. Chọn **"Deploy from GitHub repo"**
5. Chọn repository của bạn
6. Railway sẽ tự động detect và deploy

#### Cách 2: Deploy qua Railway CLI

```bash
# Login
railway login

# Tạo project mới
railway init

# Deploy
railway up
```

### Bước 3: Cấu Hình Environment Variables

Trong Railway Dashboard:
1. Vào phần **"Variables"**
2. Thêm các biến:
   - `PORT`: 3000 (Railway tự động set)
   - `NODE_ENV`: production

### Bước 4: Kiểm Tra

Railway sẽ cung cấp URL dạng: `https://your-app.railway.app`

## 📁 Cấu Trúc Project

```
aithucchien/
├── backend/                 # Backend Express API
│   ├── src/
│   │   └── server.ts       # Main server file
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # Frontend React App
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.tsx        # Main App component
│   │   ├── main.tsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
├── package.json           # Root package.json
├── railway.json           # Railway config
├── nixpacks.toml         # Nixpacks build config
├── Procfile              # Process file for deployment
└── README.md
```

## 🎨 Trang Web

- **Trang chủ** (`/`): Giới thiệu tổng quan về Quốc khánh 2/9
- **Lịch sử** (`/history`): Dòng thời gian lịch sử
- **Ý nghĩa** (`/significance`): Ý nghĩa và giá trị của ngày Quốc khánh
- **Truyền thống** (`/traditions`): Các hoạt động truyền thống
- **Sự kiện** (`/events`): Thông tin các sự kiện kỷ niệm

## 📡 API Endpoints

- `GET /api/history` - Lấy thông tin lịch sử
- `GET /api/events` - Lấy danh sách sự kiện
- `GET /api/significance` - Lấy thông tin ý nghĩa
- `GET /api/traditions` - Lấy thông tin truyền thống

## 🎯 Tính Năng Responsive

Website được tối ưu cho:
- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🔧 Scripts

```bash
npm run dev              # Chạy dev mode (frontend + backend)
npm run dev:frontend     # Chạy frontend dev server
npm run dev:backend      # Chạy backend dev server
npm run build            # Build production
npm run build:frontend   # Build frontend
npm run build:backend    # Build backend
npm start                # Start production server
npm run install:all      # Install all dependencies
```

## 🤝 Đóng Góp

Mọi đóng góp đều được chào đón! Hãy tạo Pull Request hoặc Issue nếu bạn có ý tưởng cải thiện.

## 📄 License

MIT License - Tự do sử dụng cho mục đích học tập và phi thương mại.

## 📧 Liên Hệ

- Email: info@quockhanh29.vn
- Website: https://your-app.railway.app

---

**🇻🇳 Không có gì quý hơn độc lập, tự do! - Chủ tịch Hồ Chí Minh**

