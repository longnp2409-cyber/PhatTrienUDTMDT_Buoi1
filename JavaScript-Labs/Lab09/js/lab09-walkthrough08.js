/* code goes here */
// Lab 9.8: Kiểm tra tính hợp lệ của biểu mẫu
// Hàm khởi tạo bộ lắng nghe sự kiện
function init() {
    document.getElementById("sampleForm")
        .addEventListener("submit", checkForEmptyFields);
}
// Khởi tạo khi trang tải hoàn tất
window.addEventListener("load", init);
// Hàm kiểm tra các ô nhập liệu bị bỏ trống
function checkForEmptyFields(e) {
    // Tìm khu vực hiển thị thông báo lỗi
    var errorArea = document.getElementById("errors");
    // Ẩn thông báo lỗi cũ
    errorArea.className = "hidden";
    // Tìm các ô nhập văn bản và mật khẩu
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);
    // Tạo mảng lưu các ô bị bỏ trống
    var fieldList = [];
    // Duyệt qua từng ô nhập liệu
    for (var i = 0; i < fields.length; i++) {
        // Kiểm tra ô nhập liệu bị bỏ trống
        if (fields[i].value == null || fields[i].value == "") {
            // Ngăn gửi biểu mẫu
            e.preventDefault(); // Câu lệnh quan trọng trong 9.8: Rỗng thì không cho gửi biểu mẫu
            // Thêm phần tử vào mảng
            fieldList.push(fields[i]);
        }
    }
    // Tạo nội dung thông báo lỗi
    var msg = "Các trường sau không được để trống: ";
    // Kiểm tra nếu có trường bị bỏ trống
    if (fieldList.length > 0) {
        // Ghép tên các trường vào thông báo
        for (var i = 0; i < fieldList.length; i++) {
            msg += fieldList[i].placeholder + ", ";
        }
        // Xóa dấu phẩy và khoảng trắng cuối chuỗi
        msg = msg.slice(0, -2);
        // Đưa thông báo lỗi vào thẻ div
        errorArea.innerHTML = "<p>" + msg + "</p>";
        // Hiển thị khu vực thông báo lỗi
        errorArea.className = "visible";
    }
}
