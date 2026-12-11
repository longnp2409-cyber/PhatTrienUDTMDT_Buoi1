# CSS nâng cao – Lab 07

## Thông tin sinh viên
- Họ tên: Nguyễn Phi Long
- MSSV: 87234020044
- Lớp học phần: 26C3INF50902701
- Môn: Phát triển ứng dụng TMĐT – UEH
- Giảng viên: TS. Nguyễn Mạnh Tuấn

## Mục tiêu
Thực hành định vị, float, clear, bố cục nhiều cột, responsive, hiệu ứng CSS và Bootstrap để vận dụng vào giao diện website thương mại điện tử.

## Cấu trúc thư mục
```text
CSS-NangCao/
├── index.html
├── README.md
├── css/style.css
├── js/main.js
├── assets/avatar.jpg
└── Lab07/
    ├── lab07-exercise01.html / .css
    ├── ...
    ├── lab07-exercise12.html
    ├── lab07-exercise12-desktop.css
    ├── lab07-exercise12-mobile.css
    ├── ...
    ├── lab07-exercise19.html
    ├── bootstrap/
    └── images/
```
Bài 7.13 sử dụng chung bộ file của 7.12 theo hướng dẫn của giảng viên. Liên kết của hai bài mở trạng thái cuối sau khi bổ sung viewport và dropdown. Các trạng thái trước khi chỉnh sửa được thể hiện trong ảnh minh chứng báo cáo.

## Nội dung thực hành
### Luồng tài liệu & định vị
- [7.1 – Document Flow](Lab07/lab07-exercise01.html): Điều khiển inline và block.
- [7.2 – Relative Positioning](Lab07/lab07-exercise02.html): Dịch chuyển và giữ vị trí cũ.
- [7.3 – Absolute Positioning](Lab07/lab07-exercise03.html): Định vị theo khối tham chiếu.
- [7.4 – Stacking Using Z-Index](Lab07/lab07-exercise04.html): Kiểm soát thứ tự chồng lớp.

### Float & Clear
- [7.5 – Floating Elements](Lab07/lab07-exercise05.html): Đưa hình sang trái hoặc phải.
- [7.6 – Floating in a Container](Lab07/lab07-exercise06.html): Float bên trong vùng chứa.
- [7.7 – Floating Multiple Items](Lab07/lab07-exercise07.html): Xếp nhiều hình và quan sát xuống hàng.
- [7.8 – Floating and Clearing](Lab07/lab07-exercise08.html): Dùng clear để kiểm soát bố cục.
- [7.9 – Using Positioning](Lab07/lab07-exercise09.html): Đặt chú thích và nhãn NEW trên ảnh.

### Layout & Responsive
- [7.10 – Two-Column Layout](Lab07/lab07-exercise10.html): Bố cục hai cột.
- [7.11 – Three-Column Layout](Lab07/lab07-exercise11.html): Bố cục ba cột.
- [7.12 – Media Queries](Lab07/lab07-exercise12.html): Chuyển đổi CSS tại 480/481px.
- [7.13 – Setting the Viewport](Lab07/lab07-exercise12.html): Viewport và menu dropdown; dùng chung file 7.12.

### Hiệu ứng CSS
- [7.14 – Transforms](Lab07/lab07-exercise14.html): Xoay, nghiêng, dịch chuyển, co giãn.
- [7.15 – Transitions](Lab07/lab07-exercise15.html): Chuyển màu mượt mà.
- [7.16 – More Transitions](Lab07/lab07-exercise16.html): Chuyển đổi nhiều thuộc tính.
- [7.17 – Filters](Lab07/lab07-exercise17.html): Điều chỉnh hiệu ứng hình ảnh.
- [7.18 – Animations](Lab07/lab07-exercise18.html): Tạo hoạt ảnh với keyframes.

### Bootstrap
- [7.19 – Using Bootstrap](Lab07/lab07-exercise19.html): Grid 12 cột, navbar, panel và nút bấm.

## Khó khăn và cách khắc phục
Trong bài 7.12, giao diện giả lập điện thoại vẫn bị thu nhỏ như desktop. Em kiểm tra breakpoint 480/481px ở chế độ Desktop của DevTools, sau đó thêm viewport và kiểm tra lại ở chế độ Mobile trong bài 7.13.

## Truy cập
- [Repository](https://github.com/longnp2409-cyber/PhatTrienUDTMDT_Buoi1)
- [Trang chủ GitHub Pages](https://longnp2409-cyber.github.io/PhatTrienUDTMDT_Buoi1/CSS-NangCao/) (kiểm tra sau khi triển khai)
- Chạy cục bộ: mở `index.html` bằng trình duyệt hoặc máy chủ HTTP trong VS Code; chọn Exercise tương ứng.

Giữ nguyên thư mục `bootstrap` và `images` để các đường dẫn tương đối hoạt động.

## Trang chủ và hỗ trợ AI
Trang chủ sử dụng HTML, CSS và JavaScript tách riêng, kế thừa bảng màu xanh rừng – xanh nước – vàng gỗ của bài JavaScript trước. Có chức năng tìm bài theo số hoặc nội dung (không phân biệt dấu tiếng Việt), bố cục responsive và ảnh đại diện do em cung cấp. ChatGPT hỗ trợ hướng dẫn từng Exercise, giải thích cú pháp, gợi ý sửa lỗi và xây dựng trang chủ/README; em thực hành, kiểm tra và chụp minh chứng trên máy.
