// define constructor function for Country objects
function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
}
// create an array of country objects
var countries = [
    new Country("Bahamas", "BS", "Nassau", 301790),
    new Country("Canada", "CA", "Ottawa", 33679000),
    new Country("Germany", "DE", "Berlin", 81802257),
];
// you can also push each new country object onto the end of the array
countries.push(new Country("Spain", "ES", "Madrid", 46505963));
countries.push(new Country("United Kingdom", "GB", "London", 62348447));
/* your code goes here */
// Duyệt qua từng quốc gia trong mảng
for (var i = 0; i < countries.length; i++) {
    // Lấy đối tượng quốc gia hiện tại
    var c = countries[i];
    // Tạo khung hiển thị thông tin
    document.write("<div class='box'>");
    // Hiển thị hình ảnh quốc kỳ
    document.write("<img src='flags/" + c.iso + ".png' class='boxImg'>");
    // Duyệt qua từng thuộc tính của đối tượng
    for (var propertyName in c) {
        // In đậm tên thuộc tính
        document.write("<strong>");
        document.write(propertyName + ": ");
        document.write("</strong>");
        // Hiển thị giá trị của thuộc tính
        document.write(c[propertyName]);
        document.write("<br>");
    }
    // Đóng khung thông tin
    document.write("</div>");
}
