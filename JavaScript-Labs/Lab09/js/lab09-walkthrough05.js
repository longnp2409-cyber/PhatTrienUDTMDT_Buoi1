// Lab 9.5: Xử lý sự kiện tải trang
// Khai báo biến toàn cục
var boxClass = 'movingDiv';
// Hàm tạo khung div
function outputBox(num) {
    var box = "<div class='" + boxClass + "' id='div" + num + "'>";
    box += "Đây là div " + num;
    box += "</div>";
    return box;
}
// Chờ trang web tải hoàn tất
window.addEventListener("load", function() {
    // Tìm phần tử có ID là div1
    var divToGet = document.getElementById("div1");
    // Hiển thị nội dung của phần tử
    alert(divToGet.innerHTML);
});
