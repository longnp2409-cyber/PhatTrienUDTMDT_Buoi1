/* try the different advanced selection calls here */
// Lab 10.3: Bộ chọn jQuery nâng cao
// Chọn tất cả ô nhập mật khẩu và đổi nền sang vàng
//$(':password').css('background-color', 'yellow');
// Chọn mỗi phần tử con thứ tư trong biểu mẫu
$('form :nth-child(4n)').css('background-color', 'yellow');
// Tìm các nhãn chứa nội dung tương ứng với mật khẩu
$('label:contains("Mật khẩu"), label:contains("Nhập lại MK")')
    .css("color", "black");
