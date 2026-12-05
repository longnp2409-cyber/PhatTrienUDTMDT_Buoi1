// Lab 10.9: Gửi yêu cầu GET bằng jQuery
$(function () {
    // AJAX cần máy chủ HTTP(S), không chạy trực tiếp từ ổ đĩa.
    if (location.protocol === "file:") {
        $("#results").before('<p role="status" style="color:#8b4513">Đang mở file trực tiếp. Hãy chạy bằng Live Server hoặc GitHub Pages để tải JSON.</p>');
    }
    $("#consume").click(function () {
        // Đường dẫn dữ liệu JSON mẫu
        var url = "data/cities.json";
        // Hiển thị trạng thái đang tải
        $("#results").text("Đang tải dữ liệu...");
        // Gửi yêu cầu GET
        $.get(url, function (data, status) {
            if (status == "success") {
                // Tạo danh sách rỗng
                $("#results").html("<ul></ul>");
                // Duyệt từng thành phố
                $.each(data, function (index, value) {
                    var li = $('<li/>').text(value.name);
                    li.appendTo("#results ul");
                });
            }
        }, "json")
        // Hiển thị nguyên nhân nếu tải thất bại
        .fail(function (xhr, status, error) {
            $("#results").text(
                "Không tải được dữ liệu. Mã lỗi: " +
                xhr.status + " | Trạng thái: " + status + (location.protocol === "file:" ? " | Hãy chạy qua Live Server hoặc GitHub Pages." : "")
            );
            console.log("Chi tiết lỗi:", error);
        });
    });
});
