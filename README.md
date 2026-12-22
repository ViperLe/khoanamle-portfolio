# Portfolio Lê Khoa Nam (`khoanamle.id.vn`)

Trang cá nhân song ngữ Anh / Việt. Phần mở đầu là một chuyến hải trình 3D chạy theo thao tác cuộn: cảng đêm, bốn container thành tích, rồi bình minh.

---

## 1. Sửa nội dung ở đâu?

Toàn bộ chữ nằm trong **một tệp**: [`data.js`](./data.js). Sửa phần trong ngoặc kép ở cả khối `en` và `vi`.

| Muốn đổi | Làm thế nào |
| --- | --- |
| Ảnh chân dung | Chép đè `assets/avatar.jpg` |
| CV | Chép đè `assets/Le_Khoa_Nam_CV.pdf` |
| Con số in trên container | Mục `proofs` trong `data.js` |
| Ảnh sự kiện | Mục `profile.photos` trong `data.js` |
| Video Higgsfield | Xem [`KICH-BAN-HIGGSFIELD.md`](./KICH-BAN-HIGGSFIELD.md) |

Sau khi sửa, tăng số `?v=...` trong `index.html` để trình duyệt tải bản mới.

Các tệp mã: `voyage.js` (cảnh 3D mở đầu), `port3d.js` (bãi container kỹ năng), `app.js` (nội dung và tương tác), `styles.css`, `port3d.css`.
Phông Archivo đi kèm trong `assets/fonts`, giấy phép SIL OFL.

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
