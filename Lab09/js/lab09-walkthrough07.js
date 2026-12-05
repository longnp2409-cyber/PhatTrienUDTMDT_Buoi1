/* code goes here */
// Lab 9.7: Làm việc với biểu mẫu
// Hàm thay đổi màu nền của ô nhập liệu
function setBackground(e) {
    // Khi người dùng chọn ô nhập liệu
    if (e.type == "focus") {
        e.target.style.backgroundColor = "#FFE393";
    }
    // Khi người dùng rời khỏi ô nhập liệu
    else if (e.type == "blur") {
        e.target.style.backgroundColor = "white";
    }
}
// Chờ trang web tải hoàn tất
window.addEventListener("load", function() {
    // Bộ chọn CSS cho ô văn bản và mật khẩu
    var cssSelector = "input[type=text],input[type=password]";
    // Tìm tất cả các ô nhập liệu phù hợp
    var fields = document.querySelectorAll(cssSelector);
    // Duyệt qua từng ô nhập liệu
    for (var i = 0; i < fields.length; i++) {
        // Đăng ký sự kiện khi chọn ô nhập liệu
        fields[i].addEventListener("focus", setBackground);
        // Đăng ký sự kiện khi rời khỏi ô nhập liệu
        fields[i].addEventListener("blur", setBackground);
    }
});
