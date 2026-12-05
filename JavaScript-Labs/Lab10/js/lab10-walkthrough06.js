/* put your animation code here */
// Lab 10.6: Hiệu ứng jQuery cơ bản
// Chờ DOM sẵn sàng
$(function() {
    // Hiển thị ảnh từ từ trong 1 giây
    $("#btnFadeIn").click(function() {
        $("figure").fadeIn(1000);
    });
    // Làm ảnh biến mất từ từ trong 1 giây
    $("#btnFadeOut").click(function() {
        $("figure").fadeOut(1000);
    });
    // Luân phiên ẩn và hiện trong 0,5 giây
    $("#btnFade").click(function() {
        $("figure").fadeToggle(500);
    });
    // Hiển thị ảnh bằng hiệu ứng trượt xuống
    $("#btnSlideDown").click(function() {
        $("figure").slideDown("slow");
    });
    // Ẩn ảnh bằng hiệu ứng trượt lên
    $("#btnSlideUp").click(function() {
        $("figure").slideUp("slow");
    });
    // Luân phiên trượt lên và xuống trong 2 giây
    $("#btnSlide").click(function() {
        $("figure").slideToggle(2000);
    });
});
