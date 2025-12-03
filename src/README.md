# 🔐 Hệ thống Đăng ký Người dùng

Ứng dụng đăng ký và quản lý người dùng hoàn chỉnh được xây dựng với React, TypeScript, Tailwind CSS và React Query.

## ✨ Tính năng

### Frontend
- ✅ **Routing đầy đủ**: Trang Home, Login, Sign Up với React Router
- ✅ **Form validation**: Sử dụng React Hook Form với validation chặt chẽ
- ✅ **UI/UX hiện đại**: Shadcn/ui components, responsive design
- ✅ **React Query**: Quản lý state, caching và error handling thông minh
- ✅ **Toast notifications**: Thông báo trực quan cho mọi hành động
- ✅ **Loading states**: Trải nghiệm mượt mà với loading indicators
- ✅ **Thống kê người dùng**: Dashboard hiển thị tổng quan hệ thống

### Backend Mock API
- ✅ **POST /user/register**: Đăng ký người dùng mới
- ✅ **POST /user/login**: Đăng nhập người dùng
- ✅ **Validation**: Kiểm tra email format, password strength
- ✅ **Error handling**: Xử lý lỗi rõ ràng và user-friendly
- ✅ **Mock database**: Sử dụng localStorage làm database demo
- ✅ **Password hashing**: Mock hash function (demo only)

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js 16+ hoặc trình duyệt web hiện đại

### Chạy ứng dụng
Ứng dụng này chạy ngay trên trình duyệt, không cần cài đặt gì thêm!

### Thử ngay
1. Truy cập trang chủ
2. Nhấn "Đăng ký" để tạo tài khoản mới
3. Hoặc sử dụng tài khoản demo:
   - Email: `demo@example.com`
   - Password: `demo123`

## 🏗️ Cấu trúc dự án

```
/
├── App.tsx                      # Main app với routing
├── pages/
│   ├── HomePage.tsx             # Trang chủ với features
│   ├── LoginPage.tsx            # Trang đăng nhập
│   └── SignUpPage.tsx           # Trang đăng ký
├── components/
│   ├── ui/                      # Shadcn/ui components
│   ├── UserStats.tsx            # Thống kê người dùng
│   ├── DemoCredentials.tsx      # Thông tin demo
│   └── LoadingSpinner.tsx       # Loading indicator
└── api/
    └── auth.ts                  # Mock API functions
```

## 🔧 Công nghệ sử dụng

- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **React Router**: Routing
- **React Hook Form**: Form handling & validation
- **React Query**: Data fetching & state management
- **Shadcn/ui**: UI components
- **Lucide React**: Icons
- **Sonner**: Toast notifications

## 📝 API Documentation

### Register User
```typescript
POST /user/register
Body: {
  email: string,
  password: string
}
Response: {
  id: string,
  email: string,
  createdAt: string
}
```

### Login User
```typescript
POST /user/login
Body: {
  email: string,
  password: string
}
Response: {
  id: string,
  email: string,
  createdAt: string
}
```

## 🔒 Bảo mật

**⚠️ Lưu ý**: Đây là ứng dụng demo với mock API. Trong production:

1. **Backend thực**: Thay thế mock API bằng NestJS/Express backend thực
2. **Database**: Sử dụng PostgreSQL/MongoDB thay vì localStorage
3. **Password hashing**: Sử dụng bcrypt hoặc argon2 trên backend
4. **Authentication**: Implement JWT tokens hoặc session-based auth
5. **HTTPS**: Bắt buộc sử dụng HTTPS cho production
6. **Environment variables**: Lưu API keys và secrets an toàn
7. **Rate limiting**: Protect endpoints khỏi brute force attacks
8. **CORS**: Configure CORS đúng cách cho frontend domain

## 📊 Đánh giá theo yêu cầu

| Tiêu chí | Mô tả | Trạng thái |
|----------|-------|-----------|
| Backend API | POST /register endpoint | ✅ Mock API |
| Error Handling | Xử lý lỗi rõ ràng | ✅ Hoàn thành |
| Routing | Home, Login, Sign Up | ✅ Hoàn thành |
| Sign Up Page | Form + Validation + API | ✅ Hoàn thành |
| Login Page | Form + Validation + UI | ✅ Hoàn thành |
| Deployment | Sẵn sàng deploy | ✅ Ready |

## 🚀 Nâng cấp với Supabase

Để có backend thực với database và authentication:

1. Tạo project trên [Supabase](https://supabase.com)
2. Thay thế mock API bằng Supabase client
3. Sử dụng Supabase Auth cho authentication
4. Database tự động được setup với RLS (Row Level Security)

## 📱 Responsive Design

- ✅ Mobile-first design
- ✅ Tablet optimized
- ✅ Desktop experience
- ✅ Touch-friendly interactions

## 🎨 UI/UX Features

- Gradient backgrounds
- Smooth animations
- Loading states
- Error messages
- Success notifications
- Form validation feedback
- Hover effects
- Accessible components

## 📄 License

MIT License - Free to use for any project

---

**Được xây dựng với ❤️ bằng React và TypeScript**
