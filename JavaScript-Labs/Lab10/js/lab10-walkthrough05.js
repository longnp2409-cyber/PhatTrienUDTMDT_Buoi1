/* put your DOM code here */
// Lab 10.5: Chèn phần tử DOM bằng jQuery
// Chờ DOM sẵn sàng
$(function () {
    // Tạo phần tử hình ảnh mới
    var img = $('<img src="images/art/thumbs/13030.jpg" alt="Ảnh nghệ thuật">');
    // Tìm phần tử đích
    var panel = $('.panel');
    // Bước 2: Chèn phía sau phần tử
    // panel.after(img);
    // Bước 3: Chèn phía trước phần tử
    // panel.before(img);
    // Bước 4: Chèn vào cuối bên trong phần tử
    // panel.append(img);
    // Bước 5: Chèn vào đầu bên trong phần tử
    // panel.prepend(img);
    // Bước 6: Đưa ảnh vào cuối phần tử đích
    // img.appendTo(panel);
    // Bước 7: Đưa ảnh vào đầu phần tử đích
    // img.prependTo(panel);
    // Bước 8: Đưa ảnh ra trước phần tử đích
    img.insertBefore(panel);
});
