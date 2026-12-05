/* try the different selection calls here */
// Lab 10.2: Bộ chọn jQuery cơ bản
// Tìm ô nhập văn bản theo ID
var msg = $('#msgArea');
// Thay đổi giá trị trong ô nhập liệu
msg.val("Đây là nội dung được tạo bằng jQuery");
// Chỉ thay đổi tiêu đề, không xóa nội dung khác
$('#pageTitle').html("Thực hành jQuery - Lab 10.2");
// Lấy giá trị thuộc tính class
msg.val("Class của phần tử là: " + msg.attr("class"));
// Tìm tất cả các nút bấm
var buttons = $('button');
// Đổi màu nền các nút sang đỏ
buttons.css('background-color', 'red');
// Tìm phần tử body
var temp = $('body');
// Đổi màu nền trang web sang màu ngà
temp.css("background-color", "ivory");
// Thêm class selected vào khu vực thống kê
$('.center-icons').addClass('selected');
// Việt hóa nội dung hiển thị
$('#first p').first().text(
    "Trang web thực hành thao tác DOM bằng jQuery."
);
// Việt hóa các nút bấm
$('button').text("Xem chi tiết");
// Việt hóa các tiêu đề thống kê
$('.count-title').eq(0).text("Tách cà phê");
$('.count-title').eq(1).text("Chương");
$('.count-title').eq(2).text("Bài thuyết trình");
$('.count-title').eq(3).text("Sơ đồ");
// Việt hóa nội dung giới thiệu từng hình ảnh
var descriptions = $('#stories p').not(':has(button)');
descriptions.eq(0).text(
    "Khung cảnh đồng cỏ xanh với công trình kiến trúc phía xa."
);
descriptions.eq(1).text(
    "Công trình kiến trúc màu trắng nổi bật dưới bầu trời xanh."
);
descriptions.eq(2).text(
    "Khung cảnh kênh đào Venice với những công trình kiến trúc cổ kính."
);
