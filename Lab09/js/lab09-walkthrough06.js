// Lab 9.6: Gỡ lỗi và xử lý sự kiện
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
    // Tìm tất cả phần tử có class movingDiv
    var divs = document.querySelectorAll(".movingDiv");
    // Duyệt qua từng phần tử div
    for (var i = 0; i < divs.length; i++) {
        // Lắng nghe sự kiện chuột đi vào phần tử
        divs[i].addEventListener("mouseover", function(e) {
            // Hiển thị ID của phần tử kích hoạt sự kiện
            alert("Sự kiện được kích hoạt bởi: " + e.target.id);
        });
    }
});
