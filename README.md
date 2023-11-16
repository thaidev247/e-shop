# TODO

:white_check_mark: Đã xong  
:red_circle: Chưa xong

# Thiết kế

[Figma Link](https://www.figma.com/file/EPdeWmQRk8eJ2FGhKsjPJC/E-Shop?type=design&node-id=0%3A1&mode=design&t=DridXZhLRXYI70WU-1)

### **Thống nhất:**

- Phông chữ: **Inter**  
   Thêm dòng sau vào đầu file CSS:

  ```CSS
  @import url("https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700;800;900&display=swap");
  ```

  Áp dụng phông chữ cho thẻ body:

  ```CSS
  body {
      /* Các thuộc tính khác */
      font-family: Inter;
  }
  ```

- Màu chủ đạo: **Xanh da trời**  
   Thêm các biến vào file CSS:

  ```CSS
  :root {
    --primary: #3b82f6;
    --background: #f5f5f5;
    --foreground: #0a0a0a;
  }
  ```

- Tổ chức thư mục:  
  Các trang sẽ đưa vào một thư mục riêng với định dạng `tên-trang` (ví dụ: `dang-nhap`, `dang-ky`,...), trong mỗi thư mục gồm 1 file `index.html` (mục đích là khi truy cập đến trang sẽ không hiện đuôi `html` trên thanh địa chỉ) và 1 file CSS `style.css`.

- Cấu trúc trang

  - Các thẻ link style (CSS) đặt ở cuối thẻ `head`
  - Các thẻ `script` đặt ở cuối thẻ `body` (Để phòng trường hợp script truy cập đến các thẻ chưa được tạo)
  - Thẻ `body` gồm một thẻ `header`, `main` và `footer`.
  - Phần nội dung chính mọi người sẽ đặt trong thẻ `main`

- Navbar và Footer
  1. Thêm thẻ `link` vào cuối thẻ `head`:
     ```HTML
     <link rel="stylesheet" href="/styles/navbar-footer.css" />
     ```
  2. Thêm thẻ `script` vào cuối thẻ `body`:
     ```HTML
     <script src="/scripts/navbar-footer.js"></script>
     ```

# Trang

:white_check_mark: 1. Trang chủ (Thái)

- Tất cả sản phẩm
- Bộ lọc (tuỳ chọn)

:white_check_mark: 2. Đăng nhập (Vinh)

- Tên người dùng / email
- Mật khẩu
- Quên mật khẩu
- Chưa có tài khoản?

:white_check_mark: 3. Đăng ký (Thiện)

- Tên người dùng
- Email
- Mật khẩu
- Xác nhận mật khẩu
- Đã có tài khoản

:white_check_mark: 4. Giỏ hàng (Chung)

- Danh sách sản phẩm
  - STT
  - Ảnh
  - Tên
  - Số lượng
  - Đơn giá
  - Thành tiền
- Tổng thanh toán

:white_check_mark: 5. Tin tức (Kiệt)  
:white_check_mark: 6. Thông tin tài khoản (Thái)

- Tên người dùng
- Email
- Địa chỉ giao hàng
- Lịch sử mua hàng (Tuỳ chọn)

:white_check_mark: 7. Tìm kiếm (Chung)

# Các thành phần chung

- :white_check_mark: Navbar
- :white_check_mark: Footer

# Kết nối, hoàn thiện
