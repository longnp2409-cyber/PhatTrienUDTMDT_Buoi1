// define functions in this file
//Lab08.8: Khai báo hàm tạo khung
//function outputBox() {
   //document.write("<div class='movingDiv' id='div1'>");
    //document.write("Đây là div1");
    //document.write("</div>");
//}
//Khai báo hàm trả về nội dung HTML
//function outputBox() {
   //var box = "<div class='movingDiv' id='div1'>";
    //ox += "Đây là div1";
    //box += "</div>";
    //return box;
//}
//Lab08.8: Sử dụng hàm và tham số
//Khai báo biến toàn cục
var boxClass="movingDiv";
//Khai báo hàm tạo khung
function outputBox(num) {
    //Khai báo biến cục bộ
    var box = "<div class='" + boxClass + "' id='div" + num + "'>";
    //Nối thêm nội dung
    box += "Đây là div" + num;
    box += "</div>";
    //Trả kết quả
    return box;
}
