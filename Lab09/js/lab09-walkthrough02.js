/* code goes here */
// Lab 9.2: Quan hệ giữa các nút trong DOM
// Tìm phần tử có ID là stories
//var stories = document.getElementById("stories");
// Duyệt qua tất cả các nút con
//for (var i = 0; i < stories.childNodes.length; i++) {
    // Hiển thị thông tin và loại nút
    //console.log("Nút con " + i + " = " +
        //stories.childNodes[i] +
        //" | Loại nút = " +
        //stories.childNodes[i].nodeType);
//}
// Lab 9.2: Quan hệ giữa các nút trong DOM
// Truy xuất khu vực chứa các bài viết
var stories = document.getElementById("stories");
// Duyệt tất cả các nút con
for (var i = 0; i < stories.childNodes.length; i++) {
    // Lấy nút con hiện tại
    var node = stories.childNodes[i];
    // Hiển thị thông tin trong Console
    console.log("Nút con " + i + " = " + node +
        " | Loại nút = " + node.nodeType);
    // Kiểm tra nút có phải phần tử HTML không
    if (node.nodeType === 1) {
        // Thay đổi màu nền của phần tử
        node.style.backgroundColor = "green";
    }
}
