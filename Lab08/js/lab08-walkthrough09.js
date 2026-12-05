/* code goes here */
// Lab 08.9: Functions as Objects
// Khai báo biến toàn cục
var isCanadian = true;
// Hàm tính tiền thuế
// Tham số tax nhận một hàm
function calculateTax(amount, tax) {
    return amount * tax();
}
// Hàm tính tổng tiền thanh toán
function calculateTotal(price, quantity) {
    // Tính tiền hàng
    var amount = price * quantity;
    // Tính tổng tiền hàng và tiền thuế
    return amount + calculateTax(amount, function () {
        // Xác định thuế suất
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    });
}
