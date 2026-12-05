/* put your animation code here */
// Lab 10.7: Hiệu ứng xem trước hình ảnh
// Chờ DOM sẵn sàng
$(function () {
    // Khi chuột di chuyển vào ảnh nhỏ
    $('figure img').on('mouseover', function (e) {
        // Lấy nội dung mô tả của ảnh
        var alt = $(this).attr('alt');
        // Lấy đường dẫn ảnh nhỏ
        var src = $(this).attr('src');
        // Thay đường dẫn ảnh nhỏ thành ảnh lớn
        var newsrc = src.replace("small", "medium");
        // Tạo khung xem trước
        var preview = $('<div id="preview"></div>');
        // Tạo phần tử chứa ảnh lớn
        var image = $('<img src="' + newsrc + '">');
        // Tạo đoạn văn bản chú thích
        var caption = $('<p>' + alt + '</p>');
        // Thêm ảnh và chú thích vào khung xem trước
        preview.append(image);
        preview.append(caption);
        // Thêm khung xem trước vào trang web
        $('body').append(preview);
        // Chuyển ảnh nhỏ sang màu xám
        $(this).addClass("gray");
        // Hiển thị khung xem trước trong 1 giây
        $("#preview").fadeIn(1000);
    });
    // Đăng ký sự kiện khi chuột rời khỏi ảnh
    $("figure img").on("mouseleave", removePreview);
    // Đăng ký sự kiện khi chuột di chuyển
    $("figure img").on("mousemove", movePreview);
});
// Hàm xóa khung xem trước
function removePreview() {
    // Khôi phục màu sắc của ảnh nhỏ
    $(this).removeClass("gray");
    // Xóa khung xem trước khỏi DOM
    $("#preview").remove();
}
// Hàm tự căn chỉnh khung xem trước theo màn hình
function movePreview(e) {
    var preview = $("#preview");
    // Lấy kích thước vùng hiển thị
    var windowWidth = $(window).width();
    var windowHeight = $(window).height();
    // Lấy vị trí cuộn trang
    var scrollX = $(window).scrollLeft();
    var scrollY = $(window).scrollTop();
    // Lấy kích thước khung xem trước
    var previewWidth = preview.outerWidth();
    var previewHeight = preview.outerHeight();
    // Vị trí mặc định bên phải con chuột
    var x = e.pageX + 30;
    var y = e.pageY - 10;
    // Nếu tràn sang phải thì điều chỉnh lại
    if (x + previewWidth > scrollX + windowWidth) {
        x = scrollX + windowWidth - previewWidth - 10;
    }
    // Nếu tràn xuống dưới thì đẩy khung lên trên
    if (y + previewHeight > scrollY + windowHeight) {
        y = scrollY + windowHeight - previewHeight - 10;
    }
    // Không cho khung vượt ra ngoài phía trên và bên trái
    x = Math.max(scrollX + 10, x);
    y = Math.max(scrollY + 10, y);
    // Cập nhật vị trí khung xem trước
    preview.css({
        "top": y + "px",
        "left": x + "px"
    });
}
