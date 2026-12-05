// Lab 8.10: Tạo đối tượng JavaScript
// Hàm khởi tạo đối tượng đơn hàng
function order(product, price, quantity) {
    // Khai báo các thuộc tính
    this.product = product;
    this.price = price;
    this.quantity = quantity;
    // Phương thức tính tổng tiền
    this.total = function() {
        return this.price * this.quantity;
    };
    // Phương thức hiển thị thông tin đơn hàng
    this.output = function() {
        document.write("<p>Sản phẩm: " + this.product);
        document.write("<br>Đơn giá: " + this.price);
        document.write("<br>Số lượng: " + this.quantity);
        document.write("<br>Tổng tiền: " + this.total());
    };
}
// Tạo hai đối tượng đơn hàng
var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);
// Gọi phương thức hiển thị
example1.output();
example2.output();
