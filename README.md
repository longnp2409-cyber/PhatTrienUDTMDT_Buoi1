# JavaScript Labs – UEH

- Sinh viên: Nguyễn Phi Long
- MSSV: 87234020044
- Lớp: 26C3INF50902701
- Học phần: Phát triển ứng dụng TMĐT
- Giảng viên: TS Nguyễn Mạnh Tuấn

## Mục tiêu thực hiện
Em đang học năm cuối ngành Thương mại điện tử tại UEH và làm công việc kỹ thuật CNTT tại Saigon Co.op. Em muốn hiểu cách JavaScript hoạt động trên website, từ khai báo biến, xử lý dữ liệu đến thao tác DOM, sự kiện và AJAX. Mục tiêu của em là hoàn thành 29 Exercise, hiểu được những đoạn mã chính và biết cách kiểm tra khi chương trình gặp lỗi.

## Quá trình thực hành và những khó khăn

| Nội dung | Vấn đề và cách em thực hiện |
| --- | --- |
| Lab 08 | Em thực hành theo từng Exercise, Việt hóa chú thích và tìm hiểu ý nghĩa cú pháp, đặc biệt là mảng, đối tượng và hàm. Các bài 8.2–8.4 dùng chung trang thực hành tích lũy. |
| Lab 09 | Em thực hành chọn và thay đổi phần tử DOM, xử lý sự kiện và biểu mẫu. Em dùng trình duyệt để kiểm tra kết quả từng bài. |
| Lab 10.1–10.3 | Em kiểm tra phiên bản jQuery bằng Console. Khi dùng `.html()` trên phần tử cha ở bài 10.2, nội dung bên trong có thể bị thay thế; em chuyển sang chọn đúng phần tử cần sửa. |
| Lab 10.4–10.6 | Em thực hành các sự kiện chuột, chèn phần tử và các hiệu ứng fade, slide; kiểm tra từng trạng thái trên Chrome. |
| Lab 10.7 | Khung xem trước ảnh ban đầu nằm lệch xuống bên phải và có thể bị cắt. Em bổ sung cách tính vị trí theo kích thước cửa sổ, giới hạn khung ảnh và vùng cuộn. |
| Lab 10.8 | Em thực hành thay đổi nhiều thuộc tính cùng lúc và nối các hiệu ứng `.animate()` theo thứ tự. |
| Lab 10.9 | Khi bấm nút lấy danh sách thành phố, dữ liệu không xuất hiện. Console báo CORS và `ERR_FAILED` do em mở HTML bằng `file:///`. Em chuyển sang JSON mẫu và Live Server; đã báo hoàn thành bài 10.9. |
| Cấu hình VS Code | Trong quá trình làm, em bấm nhầm cấu hình debug khiến Chrome mở `localhost:8080` khi chưa có máy chủ. Em được hướng dẫn khôi phục cấu hình mở file và dùng Live Server riêng cho AJAX. |
| Lab 10.10 | Em thực hành `.done()`, `.fail()`, `.always()`. Khi mở lại từ ổ K:, hộp thoại báo mã HTTP 0; đây là trạng thái lỗi kết nối, không phải mã HTTP 404. Bản cập nhật bổ sung hướng dẫn chạy HTTP(S), thông báo lỗi rõ hơn và khóa nút trong lúc tải. |
| Trang chủ | Em chưa hài lòng với giao diện đầu tiên và liên kết sang bài CSS cũ vì bài này chỉ tập trung JavaScript. Em yêu cầu thiết kế lại, giữ ảnh cá nhân, chia thành ba Lab và chọn màu xanh rừng, xanh nước, vàng gỗ theo sở thích. |

## Sử dụng AI trong quá trình học
Em sử dụng ChatGPT để hỗ trợ học và hoàn thiện bài thực hành. Các nội dung được hỗ trợ gồm:

- Giải thích yêu cầu từng Exercise, cú pháp HTML/JavaScript/jQuery, thuật ngữ tiếng Anh và công dụng; hướng dẫn từng bước thực hành và kiểm tra kết quả.
- Đề xuất mã nguồn, Việt hóa nội dung và chú thích; hỗ trợ cách sử dụng Console, bộ chọn, sự kiện, hiệu ứng, AJAX và JSON.
- Hướng dẫn cải tiến vị trí khung xem trước ở 10.7, phân tích lỗi CORS ở 10.9–10.10, tạo JSON mẫu thay cho nguồn dịch vụ bên ngoài và hướng dẫn Live Server.
- Hướng dẫn kiểm thử thành công/thất bại, chụp ảnh minh chứng, tổ chức thư mục và triển khai GitHub Pages.
- Hỗ trợ kiểm tra mã nguồn và liên kết, thiết kế trang chủ và danh mục ba Lab, chức năng tìm kiếm Exercise, chỉnh màu sắc, viết bản nháp README và nội dung giới thiệu/tự đánh giá.

Em trực tiếp thực hành trong VS Code, chạy thử trên Chrome, gửi hình lỗi và phản hồi để điều chỉnh. Em chọn phương án giao diện, kiểm tra lại nội dung và chịu trách nhiệm về sản phẩm nộp. Phần giới thiệu và tự đánh giá trên trang chủ là bản nháp có AI hỗ trợ, cần được em tự chỉnh bằng lời của mình trước khi nộp theo mục 9 của đề bài. Ảnh minh chứng sẽ sử dụng ảnh chụp thực tế của em, không dùng hình mô phỏng của AI thay thế.

Em trình bày mã nguồn theo cách viết gọn, không chèn dòng trống giữa các câu lệnh và chú thích, giữ thụt lề để dễ đọc và chụp ảnh minh chứng. ChatGPT hỗ trợ đồng nhất định dạng này, không thay đổi logic chỉ vì định dạng.

## Ghi chú về dữ liệu và kiểm thử
Hai bài cuối sử dụng danh sách 10 thành phố trong JSON mẫu, không khẳng định đó là dữ liệu lấy từ API gốc của giáo trình. Khi muốn kiểm thử lỗi 404 ở 10.10, em tạm đổi URL thành `data/cities_error.json` trên Live Server rồi khôi phục `data/cities.json`. Nếu mở bằng file:/// thì mã 0 có thể xuất hiện do trình duyệt chặn yêu cầu. Không tắt bảo mật Chrome để khắc phục. Kết quả triển khai GitHub Pages và ảnh minh chứng cần được kiểm tra sau khi upload.

## Liên kết
- [Trang chủ GitHub Pages](https://longnp2409-cyber.github.io/PhatTrienUDTMDT_Buoi1/JavaScript-Labs/) (sau khi triển khai).
- [Repository](https://github.com/longnp2409-cyber/PhatTrienUDTMDT_Buoi1)

## Cấu trúc
`index.html` là portfolio cá nhân giới thiệu quá trình học và điều hướng; `css/style.css` định dạng portfolio; `assets/avatar.jpg` là ảnh đại diện. `Lab08/`, `Lab09/`, `Lab10/` chứa mã nguồn và tài nguyên từng Lab.

## Trang danh mục từng Lab
- [Lab 08](Lab08/index.html)
- [Lab 09](Lab09/index.html)
- [Lab 10](Lab10/index.html)

`js/main.js` hỗ trợ tìm kiếm Exercise trong từng Lab.

## Cách chạy
Mở trang chủ qua GitHub Pages hoặc VS Code Live Server. Các bài Console cần mở F12. Lab 10.9–10.10 dùng `Lab10/data/cities.json` là dữ liệu mẫu tự tạo, không phải dữ liệu trực tiếp từ dịch vụ gốc. Không chạy hai bài AJAX bằng file:/// vì trình duyệt có thể chặn yêu cầu.

## Danh sách bài thực hành

### Lab 08 – Language Foundations

- [8.1 – Enabling/Disabling JavaScript](Lab08/lab08-walkthrough01.html): Kiểm tra khi bật hoặc tắt JavaScript. 
- [8.2 – Embedded JavaScript](Lab08/lab08-walkthrough02.html): Nhúng script trong HTML. Trang tổng hợp 8.2–8.4; xem script nhúng.
- [8.3 – External JavaScript](Lab08/lab08-walkthrough02.html): Liên kết tệp JavaScript bên ngoài. Dùng chung trang thực hành 8.2–8.4.
- [8.4 – Using Noscript](Lab08/lab08-walkthrough02.html): Thông báo khi JavaScript bị tắt. Dùng chung trang 8.2; tắt JavaScript để kiểm tra noscript.
- [8.5 – Using the Browser Console](Lab08/lab08-walkthrough05-result.html): Kiểm tra log, cảnh báo và lỗi bằng F12. Mở F12 → Console.
- [8.6 – Using Built-in JavaScript Objects](Lab08/lab08-walkthrough06.html): Làm việc với đối tượng có sẵn. 
- [8.7 – Arrays](Lab08/lab08-walkthrough07.html): Khai báo, thêm và duyệt mảng. 
- [8.8 – JavaScript Functions](Lab08/lab08-walkthrough08.html): Khai báo và gọi hàm. 
- [8.9 – Functions as Objects](Lab08/lab08-walkthrough09.html): Sử dụng hàm như đối tượng. 
- [8.10 – Creating JavaScript Objects](Lab08/lab08-walkthrough10.html): Tạo đối tượng và thuộc tính. 
- [8.11 – Arrays of Objects](Lab08/lab08-walkthrough11.html): Duyệt mảng các đối tượng. 

### Lab 09 – DOM and Events

- [9.1 – Basic DOM Selection](Lab09/lab09-walkthrough01.html): Truy xuất phần tử HTML. 
- [9.2 – DOM Family Relations](Lab09/lab09-walkthrough02.html): Tìm phần tử theo quan hệ DOM. 
- [9.3 – Modifying the DOM](Lab09/lab09-walkthrough03.html): Thay đổi nội dung và phần tử. 
- [9.4 – Simple Event Handling](Lab09/lab09-walkthrough04.html): Xử lý sự kiện tương tác. 
- [9.5 – Responding to Load Events](Lab09/lab09-walkthrough05.html): Thực thi khi trang tải xong. 
- [9.6 – Debugging Events](Lab09/lab09-walkthrough06.html): Kiểm tra và gỡ lỗi sự kiện. 
- [9.7 – Working with Forms](Lab09/lab09-walkthrough07.html): Xử lý biểu mẫu. 
- [9.8 – Form Validation](Lab09/lab09-walkthrough08.html): Kiểm tra dữ liệu nhập. 

### Lab 10 – jQuery

- [10.1 – Set Up jQuery](Lab10/lab10-walkthrough01.html): Tải và kiểm tra thư viện bằng Console. Mở F12 → Console để kiểm tra jQuery.
- [10.2 – Basic Selectors](Lab10/lab10-walkthrough02.html): Sử dụng bộ chọn cơ bản. 
- [10.3 – Advanced Selectors](Lab10/lab10-walkthrough03.html): Sử dụng bộ chọn nâng cao. 
- [10.4 – jQuery Listeners](Lab10/lab10-walkthrough04.html): Lắng nghe sự kiện. 
- [10.5 – Inserting DOM Elements](Lab10/lab10-walkthrough05.html): Chèn phần tử vào DOM. 
- [10.6 – Simple jQuery Animation](Lab10/lab10-walkthrough06.html): Hiệu ứng fade và slide. 
- [10.7 – More jQuery Animation](Lab10/lab10-walkthrough07.html): Xem trước ảnh khi di chuột. 
- [10.8 – Complex Animations](Lab10/lab10-walkthrough08.html): Kết hợp hiệu ứng animate. 
- [10.9 – GET Requests](Lab10/lab10-walkthrough09.html): Tải danh sách từ JSON bằng AJAX. Chạy qua HTTP(S); dùng JSON mẫu.
- [10.10 – jqXHR Handling](Lab10/lab10-walkthrough10.html): Xử lý thành công, thất bại và kết thúc yêu cầu. Chạy qua HTTP(S); dùng JSON mẫu.
