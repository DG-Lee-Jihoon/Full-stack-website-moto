# ALLIED FastRide - Motorcycle E-commerce Platform

Nền tảng thương mại điện tử chuyên bán xe máy cao cấp các hãng Suzuki, Kawasaki, BMW, và Ducati. Hệ thống bao gồm website khách hàng, admin panel quản lý, và backend API kết nối MongoDB Atlas.

---

## 📂 Cấu trúc dự án

```
MOTO/
├── ALLIED_FastRide/
│   ├── backend/          # Node.js REST API (Express + MongoDB)
│   ├── frontend/         # Website khách hàng (React + Vite)
├── admin/                # Admin panel quản lý sản phẩm/đơn hàng (React + Vite)
```

---

## 🚀 Công nghệ sử dụng

### Backend
- **Node.js** + **Express.js** - REST API server
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM cho MongoDB
- **JWT** - Authentication
- **Bcrypt** - Mã hóa mật khẩu
- **Stripe** - Payment gateway
- **Multer** - Upload ảnh sản phẩm

### Frontend (Customer)
- **React 19** - UI framework
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Vite** - Build tool

### Admin Panel
- **React 19** - UI framework
- **React Toastify** - Notifications
- **Axios** - HTTP client
- **Vite** - Build tool

---

## 📋 Chức năng chính

### Website khách hàng
- ✅ Xem danh sách xe máy theo hãng (Suzuki, Kawasaki, BMW, Ducati)
- ✅ Đăng ký/Đăng nhập tài khoản
- ✅ Thêm xe vào giỏ hàng
- ✅ Đặt hàng và thanh toán qua Stripe
- ✅ Xem lịch sử đơn hàng
- ✅ Phí giao hàng: 5% giá trị đơn hàng

### Admin Panel
- ✅ Thêm sản phẩm mới (tên, mô tả, giá, hãng, ảnh)
- ✅ Xem danh sách sản phẩm
- ✅ Xóa sản phẩm
- ✅ Xem danh sách đơn hàng
- ✅ Cập nhật trạng thái đơn hàng (Moto Processing → Out for Delivery → Delivered)

### Backend API
- ✅ User: register, login (JWT authentication)
- ✅ Moto: list, add, remove
- ✅ Cart: add, remove, get
- ✅ Order: place, verify, list, update status, user orders
- ✅ Upload ảnh lưu local (`/uploads`)

---

## ⚙️ Cài đặt và Chạy

### 1. Yêu cầu hệ thống
- **Node.js** >= 16.x
- **npm** >= 8.x
- MongoDB Atlas account (hoặc MongoDB local)
- Stripe account (để lấy secret key)

---

### 2. Clone project
```bash
git clone <repository-url>
cd MOTO
```

---

### 3. Setup Backend

#### 3.1. Cài dependencies
```bash
cd ALLIED_FastRide/backend
npm install
```

#### 3.2. Cấu hình `.env`
Tạo file `.env` trong thư mục `backend/`:

```env
JWT_SECRET="your-random-secret-key"
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxx
```

> ⚠️ **Lưu ý:** Hiện tại MongoDB connection string đang hardcode trong `config/db.js`. Nên chuyển sang biến môi trường:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/motor-del
```

Rồi sửa `config/db.js`:
```js
await mongoose.connect(process.env.MONGODB_URI)
```

#### 3.3. Chạy backend
```bash
npm run server
```

Backend chạy tại: **http://localhost:4000**

---

### 4. Setup Frontend (Customer)

#### 4.1. Cài dependencies
```bash
cd ALLIED_FastRide/frontend
npm install
```

#### 4.2. Chạy frontend
```bash
npm run dev
```

Frontend chạy tại: **http://localhost:5173** (hoặc port Vite tự động chọn)

---

### 5. Setup Admin Panel

#### 5.1. Cài dependencies
```bash
cd admin
npm install
```

#### 5.2. Chạy admin panel
```bash
npm run dev
```

Admin panel chạy tại: **http://localhost:5174** (hoặc port Vite tự động chọn)

---

## 🔧 Thứ tự khởi động hệ thống

**Bắt buộc chạy backend trước**, rồi mới chạy frontend/admin:

1️⃣ **Terminal 1 - Backend:**
```bash
cd ALLIED_FastRide/backend
npm run server
```

2️⃣ **Terminal 2 - Frontend:**
```bash
cd ALLIED_FastRide/frontend
npm run dev
```

3️⃣ **Terminal 3 - Admin (nếu cần):**
```bash
cd admin
npm run dev
```

---

## 🗄️ Database

### MongoDB Atlas
- **Cluster:** `cluster0.y5ipn5e.mongodb.net`
- **Database:** `motor-del`
- **Collections:**
  - `users` - Tài khoản khách hàng
  - `motos` - Danh sách xe máy
  - `orders` - Đơn hàng
  - `carts` - Giỏ hàng (embedded trong user hoặc collection riêng)

### Lưu ý quan trọng
- ⚠️ **Resume cluster** nếu bị paused (free tier M0 tự động pause sau 60 ngày không dùng)
- ⚠️ **Whitelist IP** trong Network Access trên MongoDB Atlas
- Ảnh sản phẩm upload lưu tại: `backend/uploads/`

---

## 🔑 API Endpoints

### Base URL: `http://localhost:4000`

#### **User**
- `POST /api/user/register` - Đăng ký (name, email, password)
- `POST /api/user/login` - Đăng nhập

#### **Moto**
- `GET /api/moto/list` - Lấy danh sách xe
- `POST /api/moto/add` - Thêm xe mới (admin, cần upload ảnh)
- `POST /api/moto/remove` - Xóa xe (admin)

#### **Cart**
- `POST /api/cart/add` - Thêm vào giỏ (cần token)
- `POST /api/cart/remove` - Xóa khỏi giỏ (cần token)
- `POST /api/cart/get` - Lấy giỏ hàng (cần token)

#### **Order**
- `POST /api/order/place` - Đặt hàng + tạo Stripe session (cần token)
- `POST /api/order/verify` - Xác nhận thanh toán
- `POST /api/order/userorders` - Lịch sử đơn hàng user (cần token)
- `GET /api/order/list` - Danh sách đơn hàng (admin)
- `POST /api/order/status` - Cập nhật trạng thái (admin)

#### **Static Files**
- `GET /images/:filename` - Lấy ảnh sản phẩm từ `uploads/`

---

## 🛠️ Troubleshooting

### ❌ Backend không kết nối MongoDB
```
Error: querySrv ENOTFOUND _mongodb._tcp.cluster0.xxxxx.mongodb.net
```

**Giải pháp:**
1. Kiểm tra internet/DNS
2. Resume cluster trên MongoDB Atlas (nếu paused)
3. Whitelist IP trong Network Access (thử `0.0.0.0/0` để test)

---

### ❌ Frontend không gọi được API
```
Cannot connect to server. Please make sure the backend is running.
```

**Giải pháp:**
- Chạy backend trước rồi mới chạy frontend
- Kiểm tra `StoreContext.jsx` có đúng URL: `http://localhost:4000`

---

### ❌ Stripe không hoạt động

**Giải pháp:**
- Kiểm tra `STRIPE_SECRET_KEY` trong `.env`
- Sử dụng test key: `sk_test_...` (không dùng live key `sk_live_...`)

---

## 📱 Tính năng tương lai (TODO)

- [ ] Tìm kiếm xe theo tên/giá
- [ ] Filter xe theo khoảng giá
- [ ] Đánh giá và review sản phẩm
- [ ] Wishlist (danh sách yêu thích)
- [ ] Admin login riêng (hiện admin không có auth)
- [ ] Send email xác nhận đơn hàng
- [ ] Deploy lên production (Vercel/Railway + MongoDB Atlas)

---

## 👨‍💻 Developer

**Trương Quang Hưng**

---

## 📄 License

MIT License - free to use for learning purposes
