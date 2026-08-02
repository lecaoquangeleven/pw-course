# Key Takeaways - Lesson 2

## 1. Markdown

Dùng để: Tạo định dạng tài liệu dễ đọc

**Ký tự chính:**
- `#` → Tiêu đề cấp 1
- `##` → Tiêu đề cấp 2
- `*` hoặc `_` → In nghiêng
- `**text**` → In đậm

---

## 2. If/Else - Câu Điều Kiện

Dùng để: Kiểm tra điều kiện trước khi thực thi code

**Cú pháp cơ bản:**
```javascript
if ( điều kiện ) {
  // code nếu đúng
} else {
  // code nếu sai
}
```

**Kết hợp nhiều điều kiện:**
- AND `&&` → Cả 2 điều kiện phải đúng
- OR `||` → 1 trong 2 điều kiện đúng

**Nested condition (điều kiện lồng nhau):**
```javascript
if ( điều kiện 1 ) {
  if ( điều kiện 2 ) {
    // code nếu cả 2 đúng
  }
}
```

---

## 3. Vòng Lặp (For Loop)

Dùng để: Lặp lại 1 câu lệnh nhiều lần mà không cần viết lại

**Cú pháp:**
```javascript
for ( let i = khởi tạo ; điều kiện lặp ; cập nhật ) {
  // code chạy lặp lại
}
```

**3 phần trong for loop:**
- **Khởi tạo:** Chạy 1 lần khi vòng lặp bắt đầu
- **Điều kiện lặp:** Nếu đúng thì chạy tiếp, sai thì dừng
- **Cập nhật:** Chạy vào cuối mỗi vòng lặp để thay đổi biến

**Ví dụ:**
```javascript
for (let i = 0; i < 5; i++) {
  console.log(i);  // In: 0, 1, 2, 3, 4
}
```

**Các biến thể:**
- `for (i++)` → Tăng (lặp tiến)
- `for (i--)` → Giảm (lặp lùi)
- `for (i += 4)` → Tăng 4 (cách nhau 4 đơn vị)

---