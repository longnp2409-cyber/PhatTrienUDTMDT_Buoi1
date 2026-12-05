/* add code here */
// Lab08.7: Khai báo mảng các ngày trong tuần
var daysOfWeek = new Array(
    "Thứ Hai", "Thứ Ba", "Thứ Tư",
    "Thứ Năm", "Thứ Sáu"
);
// Thêm thứ Bảy vào cuối mảng
daysOfWeek.push("Thứ Bảy");
// Thêm Chủ nhật vào đầu mảng
daysOfWeek.unshift("Chủ Nhật");
// Thử thêm Chủ nhật vào cuối mảng
// daysOfWeek.push("<br>" + "Chủ Nhật");
// Hiển thị mảng các ngày trong tuần
// document.write(daysOfWeek + "<br>");
// Tiếp tục tạo bảng
document.write("<table border='1'>");
document.write("<tr>");
// Duyệt mảng và hiển thị các ngày trong tuần
for (var i = 0; i < daysOfWeek.length; i++) {
    // In nghiêng tên ngày dài từ 4 ký tự trở lên
    if (daysOfWeek[i].length < 4) {
        var day = daysOfWeek[i];
    } else {
        var day = "<em>" + daysOfWeek[i] + "</em>";
    }
    // In tên ngày
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");
// Tạo các ngày từ 1 đến 30
var date = 1;
// Vòng lặp tạo 5 hàng
for (var row = 0; row < 5; row++) {
    document.write("<tr>");
    // Vòng lặp tạo 7 cột
    for (var col = 0; col < 7; col++) {
        if (date <= 30) {
            document.write("<td>" + date + "</td>");
            date++;
        } else {
            document.write("<td></td>");
        }
    }
    document.write("</tr>");
}
document.write("</table>");
