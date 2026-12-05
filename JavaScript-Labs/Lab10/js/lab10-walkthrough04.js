/* put your event code here */
// Lab 10.4: Lắng nghe sự kiện bằng jQuery
// Chờ DOM sẵn sàng
$(function () {
    // Đăng ký nhiều sự kiện liên tiếp cho khung
    $(".panel")
        // Khi người dùng di chuyển chuột trong khung
        .on("mousemove", function (e) {
            // Hiển thị tọa độ chuột trên trang web
            $("#message").html(
                "Tọa độ X = " + e.pageX +
                " | Tọa độ Y = " + e.pageY
            );
        })
        // Khi chuột rời khỏi khung
        .on("mouseleave", function (e) {
            $("#message").html("Chuột đã rời khỏi khung!");
        })
        // Khi người dùng bấm chuột vào khung
        .on("click", function () {
            $("#message").html("Đã ngừng cập nhật tọa độ chuột!");
            // Hủy đăng ký sự kiện di chuyển chuột
            $(".panel").off("mousemove");
        });
});
