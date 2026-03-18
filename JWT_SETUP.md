# JWT Setup Complete - Cách A (Optional)

## Flow OAuth + JWT:

```
1. User đăng nhập Google/Facebook
   ↓
2. NextAuth gọi /api/users/sync (Backend)
   ↓
3. Backend tạo JWT token + lưu user vào MongoDB
   ↓
4. Return {user, token} về Frontend
   ↓
5. NextAuth lưu token vào session
   ↓
6. Frontend gửi JWT token khi call API (notes, tasks)
   ↓
7. Backend verify JWT (optional - nếu có token)
```

## Cấu trúc đã tạo:

**Backend:**
- ✅ `src/middleware/auth.ts` - JWT middleware (optional verify)
- ✅ `src/controllers/userController.ts` - Generate JWT token
- ✅ Routes được thêm middleware `verifyJWTOptional`
  - `/api/notes` ✅
  - `/api/tasks` ✅
  - `/api/users` ✅

**Frontend:**
- ✅ `src/hooks/useAPI.ts` - Hook gửi JWT token tự động
- ✅ `src/app/api/auth/[...nextauth]/route.ts` - Lưu JWT vào session
- ✅ `src/app/notes-example/page.tsx` - Example sử dụng useAPI hook

## Cách sử dụng Frontend:

### Cách 1: Sử dụng Hook `useAPI` (Khuyến cáo)
```typescript
'use client';

import { useAPI } from '@/hooks/useAPI';

export default function MyComponent() {
  const { fetchAPI, session } = useAPI();

  const fetchData = async () => {
    // useAPI tự động thêm JWT token vào header
    const res = await fetchAPI('http://localhost:5000/api/notes');
    const data = await res.json();
  };

  return <div>...</div>;
}
```

### Cách 2: Manual sử dụng session.user.accessToken
```typescript
'use client';

import { useSession } from 'next-auth/react';

export default function MyComponent() {
  const { data: session } = useSession();

  const fetchData = async () => {
    const res = await fetch('http://localhost:5000/api/notes', {
      headers: {
        Authorization: `Bearer ${session?.user?.accessToken}`,
      },
    });
    const data = await res.json();
  };

  return <div>...</div>;
}
```

### Cách 3: Không cần JWT (vẫn hoạt động vì optional)
```typescript
const res = await fetch('http://localhost:5000/api/notes');
// Vẫn được phép vì middleware verifyJWTOptional
```

## Postman Testing:

**Cách 1: Không dùng JWT (đơn giản)**
```
GET http://localhost:5000/api/notes
```
✅ Hoạt động (vì JWT optional)

**Cách 2: Dùng JWT (bảo mật)**
```
1. POST http://localhost:5000/api/users/sync
   Body: {
     "email": "test@gmail.com",
     "name": "Test User",
     "avatar": "url",
     "provider": "google",
     "providerId": "123456"
   }
   Response: { "user": {...}, "token": "jwt_token_here" }

2. GET http://localhost:5000/api/notes
   Header: Authorization: Bearer {jwt_token_here}
```
✅ Hoạt động với JWT verify

## Environment Variables:

**Backend (.env):**
```
JWT_SECRET=your_secret_key
```

**Frontend (.env.local):**
```
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

## Lợi ích Cách A (Optional JWT):

✅ **Postman test dễ** - Không bắt buộc token
✅ **Frontend bảo mật** - Tự động gửi token qua useAPI hook
✅ **Backward compatible** - Cũ API calls không token vẫn hoạt động
✅ **Flexible** - Tùy chọn verify hay không

## Nếu muốn bắt buộc JWT (Required):

Thay `verifyJWTOptional` → `verifyJWTRequired` trong routes
```typescript
router.get('/', verifyJWTRequired, getNotes); // Required JWT
```

## Next Steps:

1. ✅ Cài npm packages
2. ✅ Setup JWT middleware + generate token
3. ✅ Update NextAuth callback
4. ✅ Tạo useAPI hook
5. ⚙️ Update notes/tasks pages để sử dụng useAPI hook

Bạn cần update `notes/page.tsx` và `tasks/page.tsx` không?
