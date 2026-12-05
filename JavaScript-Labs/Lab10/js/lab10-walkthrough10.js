// Lab 10.10: Xử lý yêu cầu AJAX bằng jqXHR
// Chờ DOM sẵn sàng
$(function() {
    // AJAX cần máy chủ HTTP(S), không chạy trực tiếp từ ổ đĩa.
    if (location.protocol === "file:") {
        $("#results").before('<p role="status" style="color:#8b4513">Đang mở file trực tiếp. Hãy chạy bằng Live Server hoặc GitHub Pages để tải JSON.</p>');
    }
    // Ẩn biểu tượng đang tải khi mới mở trang
    $('.animLoading').hide();
    // Khi người dùng bấm nút lấy dữ liệu
    $("#consume").click(function() {
        // Xóa kết quả cũ để tránh trùng lặp
        $("#results").html("<ul></ul>");
        // Hiển thị biểu tượng đang tải
        $('.animLoading').stop(true, true).show();
        $('#consume').prop('disabled', true);
        // Nguồn dữ liệu JSON mẫu từ bài 10.9
        var url = "data/cities.json";
        // Gửi yêu cầu GET
        $.get(url, null, null, "json")
            // Xử lý khi tải dữ liệu thành công
            .done(function(data) {
                // Duyệt từng thành phố
                $.each(data, function(index, value) {
                    // Tạo phần tử li chứa tên thành phố
                    var li = $('<li/>').text(value.name);
                    // Thêm vào danh sách kết quả
                    li.appendTo("div#results ul");
                });
            })
            // Xử lý khi tải dữ liệu thất bại
            .fail(function(xhr, status, error) {
                alert("Không tải được dữ liệu!" +
                    "\nMã HTTP: " + xhr.status +
                    "\nTrạng thái: " + status +
                    "\nChi tiết lỗi: " + (location.protocol === "file:" ? "Chrome có thể chặn AJAX từ file:///. Hãy mở qua Live Server hoặc GitHub Pages." : (error || "Kiểm tra Network trong F12.")));
            })
            // Luôn thực hiện khi yêu cầu kết thúc
            .always(function() {
                // Ẩn biểu tượng đang tải bằng hiệu ứng
                $('.animLoading').fadeOut("slow");
                $('#consume').prop('disabled', false);
            });
    });
});
