/**
 * HỆ THỐNG XÁC THỰC MÃ GIẢM GIÁ - TECHBUGS (LEGACY CODE)
 * Nhiệm vụ: Kiểm tra xem khách hàng có đủ điều kiện nhận giảm giá hay không.
 */
function checkDiscount(userRole, voucherCode, orderTotal) {
    let message = "";
    // LỖI LOGIC: Sử dụng if-else lồng nhau quá nhiều (Spaghetti Code)
    // LỖI BẢO MẬT: Sử dụng toán tử == gây ra lỗi ép kiểu (Type Coercion)
    if (userRole == "ADMIN") {
        message = "Admin: Giảm giá đặc biệt 50%";
    } else {
        if (userRole == "VIP") {
            if (voucherCode == true) { // Lỗi tiềm ẩn: voucherCode có thể là chuỗi "true" hoặc số 1
                if (orderTotal >= 500) {
                    message = "VIP: Giảm giá 30%";
                } else {
                    message = "VIP: Đơn hàng chưa đủ 500k để giảm giá";
                }
            } else {
                message = "VIP: Cần có mã Voucher hợp lệ";
            }
        } else {
            if (orderTotal >= 1000) {
                message = "Member: Đơn hàng lớn, giảm giá 10%";
            } else {
                message = "Khách hàng thường: Không có giảm giá";
            }
        }
    }
    return message;
}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
// Case 1: Khách hàng nhập mã Voucher là số 1 (Hệ thống cũ coi 1 == true)
console.log("Test Case 1 (1 == true):", checkDiscount("VIP", 1, 600)); 
// Case 2: LỖI BẢO MẬT NGHIÊM TRỌNG
// Khách hàng không có voucher (nhập số 0 hoặc chuỗi rỗng ""), hệ thống vẫn có thể bị "lừa"
console.log("Test Case 2 (0 == false):", checkDiscount("VIP", 0, 600)); 
// Case 3: Nhập null hoặc undefined cho voucher
console.log("Test Case 3 (null):", checkDiscount("VIP", null, 600));