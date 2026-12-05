/* code goes here */
// Lab 9.4: Xử lý sự kiện và hiệu ứng
// Hàm xử lý sự kiện ẩn và hiện nội dung
function simpleHandler(event) {
   // Tìm đoạn văn bản cần xử lý
    var content = document.getElementById("content");
    // Kiểm tra trạng thái của nút
    if (btn.innerHTML == "Ẩn") {
        // Đổi nội dung nút
        btn.innerHTML = "Hiện";
        // Áp dụng hiệu ứng biến mất
        content.className = "makeItDisappear";
        // Ẩn nội dung sau 1000 mili giây
        setTimeout(function() {
            content.style.display = "none";
        }, 1000);
    } else {
        // Đổi nội dung nút
        btn.innerHTML = "Ẩn";
        // Hiển thị đoạn văn bản
        content.style.display = "block";
        // Khôi phục hiệu ứng sau 500 mili giây
        setTimeout(function() {
            content.className = "makeItNormal";
        }, 500);
    }
}
//Hàm xử lý khi người dùng rê chuột vào hình ảnh
// Tìm nút bấm và lắng nghe sự kiện click
var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);
// Tìm hình ảnh
var img = document.getElementById("mainImage");
// Chuyển ảnh sang màu xám khi chuột đi vào
img.addEventListener("mouseover", function(event) {
    img.className = "makeItGray";
});
// Khôi phục màu ảnh khi chuột đi ra
img.addEventListener("mouseout", function(event) {
    img.className = "makeItNormal";
});
