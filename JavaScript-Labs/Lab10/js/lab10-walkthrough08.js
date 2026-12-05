/* put your animation code here */
// Lab 10.8: Hiệu ứng chuyển động phức tạp
// Chờ DOM sẵn sàng
$(function() {
    // Xử lý khi người dùng bấm nút
    $("button").click(function() {
        // Tìm khối hình chữ nhật
        $("#box")
            // Hiệu ứng 1: Di chuyển sang phải,
            // tăng độ đục và giảm chiều cao
            .animate({
                left: '495px',
                opacity: '1',
                height: '50px'
            })
            // Hiệu ứng 2: Di chuyển xuống dưới
            // và giảm độ đục
            .animate({
                top: '400px',
                opacity: '0.2'
            })
            // Hiệu ứng 3: Tăng chiều cao
            // trong thời gian 2 giây
            .animate({
                height: '200px'
            }, 2000);
    });
});
