# LONG CINEMA – ASP.NET Core MVC

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Phi Long
- MSSV: 87234020044
- Trường: Đại học Kinh tế TP. Hồ Chí Minh (UEH)
- Môn học: Phát triển ứng dụng thương mại điện tử
- Giảng viên: TS. Nguyễn Mạnh Tuấn

## 2. Giới thiệu dự án

Long Cinema là website thương mại điện tử mô phỏng hệ thống giới thiệu phim và đặt mua vé xem phim, được phát triển bằng ASP.NET Core MVC.

## 3. Công nghệ sử dụng

- ASP.NET Core MVC – .NET 10
- C# và Razor View
- Entity Framework Core
- Microsoft SQL Server
- ASP.NET Core Identity
- HTML, CSS, JavaScript và Bootstrap
- Visual Studio Code
- GitHub và Somee Hosting

## 4. Chức năng

- Quản lý phim và thể loại.
- Thêm, sửa, xóa và xem chi tiết phim.
- Upload hình ảnh sản phẩm.
- Đăng ký và đăng nhập.
- Quản lý giỏ hàng bằng Session.
- Đặt hàng, lưu hóa đơn và thông tin giao hàng.
- Hỗ trợ gửi email xác nhận đơn hàng.
- Hiển thị danh sách 7 phim thuộc nhiều thể loại.

## 5. Hướng dẫn chạy mã nguồn

Cài đặt .NET 10 SDK và SQL Server.

Mở Terminal tại thư mục SourceCode, thực hiện:

```powershell
dotnet restore
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "YOUR_CONNECTION_STRING"
dotnet ef database update
dotnet run --environment Development
```

Cần cài đặt công cụ dotnet-ef tương thích nếu chưa có.

Cấu hình email bằng User Secrets hoặc biến môi trường khi cần kiểm thử chức năng gửi email.

Thông tin kết nối và mật khẩu thật không được cung cấp trong repository vì lý do bảo mật.

## 6. Khó khăn và cách khắc phục

| Sự cố | Giải pháp |
|---|---|
| Thiếu dung lượng hosting | Tối ưu bản Publish từ 201,63 MB xuống 89,41 MB |
| Upload thất bại | Xóa các tập tin giải nén dở dang |
| HTTP 500.30 và 503 | Chẩn đoán IIS, chuyển sang OutOfProcess |
| Xung đột cổng localhost | Kiểm thử trên cổng 5099 |
| Hình ảnh không hiển thị | Đồng bộ PicturePath và bổ sung UseStaticFiles() |
| Upload GitHub vượt 100 file | Sử dụng Git CLI |

## 7. Đường dẫn dự án

- Website: http://longcinema87234020044.somee.com/
- Repository: https://github.com/longnp2409-cyber/PhatTrienUDTMDT_Buoi1
- Mã nguồn: https://github.com/longnp2409-cyber/PhatTrienUDTMDT_Buoi1/tree/main/ASP-CORE/SourceCode

## 8. Hạn chế

Website được triển khai trên hosting miễn phí Somee. HTTPS và các chức năng giao dịch trên môi trường hosting chưa được kiểm thử đầy đủ. Dữ liệu phim, giá và đánh giá phục vụ mục đích học tập, không phải giao dịch thương mại thực tế.

© 2026 – Nguyễn Phi Long – 87234020044 – UEH.