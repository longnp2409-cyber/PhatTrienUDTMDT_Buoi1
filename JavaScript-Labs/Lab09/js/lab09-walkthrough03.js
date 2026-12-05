/* code goes here */
/* Lab 9.3: Thay đổi cấu trúc DOM */
// Tìm phần tử có ID là first
var first = document.getElementById("first");
// Tạo một nút văn bản mới
var text = document.createTextNode("Đây là nội dung được tạo bằng JavaScript");
// Tạo một phần tử HTML mới là thẻ p
var p = document.createElement("p");
// Thêm nút văn bản vào thẻ p
p.appendChild(text);
// Thêm thẻ p vào phần tử first
first.appendChild(p);
p.style.color = "red";
// Tìm danh sách chứa các biểu tượng thống kê
var icons = document.getElementById("iconList");
// Xóa phần tử con có ID là deleteThisOne
icons.removeChild(document.getElementById("deleteThisOne"));
