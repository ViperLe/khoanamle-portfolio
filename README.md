# Portfolio Lê Khoa Nam (`khoanamle.id.vn`)

Trang web Portfolio cá nhân song ngữ (**Anh / Việt**), tích hợp chế độ **Giao diện Tối / Sáng (Dark / Light Mode)** và nút **Tải CV PDF**, được thiết kế dễ chỉnh sửa nhất có thể mà không cần cài đặt công cụ phức tạp.

---

## 1. Chỉnh sửa chi tiết nội dung ở đâu?

Toàn bộ thông tin trên trang web đều nằm gọn trong **1 tệp duy nhất**: [`data.js`](./data.js).

- **Sửa chữ (Giới thiệu, Kinh nghiệm, Thành tích, Học vấn, Kỹ năng, Email, SĐT):**
  Mở tệp `data.js`, sửa nội dung nằm trong dấu ngoặc kép `"..."` ở phần tiếng Anh (`en`) và tiếng Việt (`vi`), sau đó lưu lại (`Cmd + S`).
- **Thêm ảnh chân dung (Avatar):**
  Chép bức ảnh chân dung của bạn vào thư mục `assets/` và đặt tên là **`avatar.jpg`**. Trang web sẽ tự động nhận diện và hiển thị ảnh thay cho biểu tượng chữ `LKN`.
- **Cập nhật tệp CV PDF:**
  Thay thế tệp `assets/Le_Khoa_Nam_CV.pdf` bằng bản CV mới của bạn (giữ nguyên tên tệp).

---

## 2. Cách đưa trang web lên tên miền `khoanamle.id.vn` miễn phí (Nhanh nhất)

### Cách A: Kéo-thả lên Netlify hoặc Cloudflare Pages (Không cần biết Git — mất ~3 phút)
1. Đăng ký tài khoản miễn phí tại **https://app.netlify.com** (hoặc **https://dash.cloudflare.com** → *Workers & Pages*).
2. Tại Netlify: vào mục **Sites** → kéo nguyên thư mục `khoanamle-portfolio` thả vào ô **"Drag and drop your site output folder here"**. Trang web sẽ chạy ngay lập tức!
3. Bấm **Domain management** → **Add a domain** → nhập `khoanamle.id.vn`.
4. Mở trang quản lý tên miền Mắt Bão tại **https://manage.matbao.net/domains** → chọn **`khoanamle.id.vn`** → tab **Cấu hình DNS**:
   - Tạo bản ghi **A** với tên `@` trỏ về IP mà Netlify cung cấp (`75.2.60.5`).
   - Tạo bản ghi **CNAME** với tên `www` trỏ về địa chỉ `<ten-site-cua-ban>.netlify.app`.
5. Đợi khoảng 10–30 phút để Mắt Bão cập nhật DNS và Netlify tự động cấp chứng chỉ bảo mật HTTPS miễn phí.

### Cách B: Dùng GitHub + Vercel (Tiện cập nhật lâu dài)
1. Đưa thư mục `khoanamle-portfolio` lên một kho chứa (repository) trên **GitHub**.
2. Đăng nhập **https://vercel.com** bằng GitHub → bấm **Add New Project** → chọn kho chứa vừa tạo → bấm **Deploy**.
3. Vào tab **Settings → Domains** trên Vercel → nhập `khoanamle.id.vn`.
4. Mở **https://manage.matbao.net/domains** → chọn **`khoanamle.id.vn`** → tab **Cấu hình DNS**:
   - Bản ghi **A**: Host `@` → Giá trị `76.76.21.21`
   - Bản ghi **CNAME**: Host `www` → Giá trị `cname.vercel-dns.com`
