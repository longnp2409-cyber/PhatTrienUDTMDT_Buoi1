/* add code below this */
// Exercise 8.6: Sử dụng các đối tượng có sẵn
// 1. Khai báo chuỗi và đối tượng String
var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";
var stringFour = new String("Test");
// 2. Kiểm tra kiểu dữ liệu
document.write("<br>Kiểu dữ liệu của stringOne: " + typeof stringOne);
document.write("<br>Kiểu dữ liệu của stringTwo: " + typeof stringTwo);
document.write("<br>Kiểu dữ liệu của stringThree: " + typeof stringThree);
document.write("<br>Kiểu dữ liệu của stringFour: " + typeof stringFour);
// 3. So sánh giá trị và kiểu dữ liệu
if (stringOne == stringTwo)
    document.write("<br>stringOne có giá trị bằng stringTwo");
if (stringOne == stringFour)
    document.write("<br>stringOne có giá trị bằng stringFour");
if (stringOne === stringTwo)
    document.write("<br>stringOne có giá trị và kiểu dữ liệu giống stringTwo");
if (stringTwo === stringThree)
    document.write("<br>stringTwo có giá trị và kiểu dữ liệu giống stringThree");
if (stringTwo === stringFour)
    document.write("<br>stringTwo có giá trị và kiểu dữ liệu giống stringFour");
// 4. Hiển thị ngày giờ hiện tại
var dateOne = new Date();
document.write("<p>" + dateOne + "</p>");
// 5. Sử dụng đối tượng Math
document.write(Math.PI + "<br/>");
document.write(Math.sqrt(4) + "<br/>");
document.write(Math.random() + "<br/>");
