/* code goes here */
// Lab 9.1: Truy xuất phần tử theo ID
//Nhóm 1: Truy xuất phần tử theo ID
// Tìm vùng nhập văn bản theo ID
var msg = document.getElementById("msgArea");
msg.value = "Đây là nội dung được tạo bởi JavaScript";
// Thay đổi tiêu đề thông qua biến
var title = document.getElementById("pageTitle");
title.innerHTML = "Tiêu đề mới";
// Thay đổi tiêu đề trực tiếp
document.getElementById("pageTitle").innerHTML = "Thực hành DOM - Lab 9.1";
// Lấy nội dung có chứa thẻ HTML
msg.value = document.getElementById("first").innerHTML;
// Lấy nội dung văn bản, không lấy thẻ HTML
msg.value = document.getElementById("first").innerText;
// Lấy giá trị thuộc tính class
msg.value = "Class của phần tử là: " + msg.getAttribute("class");
//Nhóm 2: Truy xuất phần tử theo Tên Thẻ
// Truy xuất phần tử theo tên thẻ
var elem = document.getElementsByTagName("textarea");
elem[0].value = "Truy xuất phần tử theo tên thẻ";
// Tìm tất cả các thẻ span
elem = document.getElementsByTagName("span");
// Duyệt và hiển thị nội dung của từng thẻ span
for (var i = 0; i < elem.length; i++) {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}
// Xóa nội dung cũ trong ô văn bản
document.getElementById("msgArea").value = "";
// Tìm các phần tử có class count-number
var counts = document.getElementsByClassName("count-number");
// Duyệt và hiển thị giá trị của từng phần tử
for (var i = 0; i < counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}
//Nhóm 3: Truy xuất phần tử theo CSS Selector
// Tìm phần tử đầu tiên khớp với CSS Selector
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;
// Tìm tất cả phần tử khớp với CSS Selector
ps = document.querySelectorAll("#first p");
for (var i = 0; i < ps.length; i++) {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}
// Thay đổi thuộc tính class để ẩn textarea
document.getElementById("msgArea").setAttribute("class", "hidden");
// Thay đổi màu nền của khu vực features
document.getElementById("features").style.backgroundColor = "green";
