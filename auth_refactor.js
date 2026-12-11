/**
 * HỆ THỐNG XÁC THỰC MÃ GIẢM GIÁ - TECHBUGS (LEGACY CODE)
 * Nhiệm vụ: Kiểm tra xem khách hàng có đủ điều kiện nhận giảm giá hay không.
 */

// Code cũ
// function checkDiscount(userRole, voucherCode, orderTotal) {
//     let message = "";
//     // LỖI LOGIC: Sử dụng if-else lồng nhau quá nhiều (Spaghetti Code)
//     // LỖI BẢO MẬT: Sử dụng toán tử == gây ra lỗi ép kiểu (Type Coercion)
//     if (userRole == "ADMIN") {
//         message = "Admin: Giảm giá đặc biệt 50%";
//     } else {
//         if (userRole == "VIP") {
//             if (voucherCode == true) { // Lỗi tiềm ẩn: voucherCode có thể là chuỗi "true" hoặc số 1
//                 if (orderTotal >= 500) {
//                     message = "VIP: Giảm giá 30%";
//                 } else {
//                     message = "VIP: Đơn hàng chưa đủ 500k để giảm giá";
//                 }
//             } else {
//                 message = "VIP: Cần có mã Voucher hợp lệ";
//             }
//         } else {
            // if (orderTotal >= 1000) {
            //     message = "Member: Đơn hàng lớn, giảm giá 10%";
            // } else {
            //     message = "Khách hàng thường: Không có giảm giá";
            // }
//         }
//     }
//     return message;
// }

// Code mới
function checkDiscount(userRole, voucherCode, orderTotal) {
    // Giả sử Voucher chỉ có dạng số, không có dạng chữ
const hasValidVoucher = typeof voucherCode === "number" && voucherCode.trim() !== "" && !Number.isNaN(voucherCode);

  if (userRole === "ADMIN") {
    return "Admin: Giảm giá đặc biệt 50%";
  }

  if (userRole === "VIP") {
    if (!hasValidVoucher) {
      return "VIP: Cần có mã Voucher hợp lệ";
    }
    return orderTotal >= 500 ? "VIP: Giảm giá 30%" : "VIP: Đơn hàng chưa đủ 500k để giảm giá";
  }

  if (!hasValidVoucher) {
    return "Cần có mã Voucher hợp lệ";
  }

  if (userRole === "MEMBER" && orderTotal >= 1000) {
    return "Member: Đơn hàng lớn, giảm giá 10%";
  }

  return "Khách hàng thường: Không có giảm giá";
}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
// Case 1: Khách hàng nhập mã Voucher là số 1 (Hệ thống cũ coi 1 == true)
console.log("Test Case 1 (1 == true):", checkDiscount("VIP", 1, 600)); 
// Case 2: LỖI BẢO MẬT NGHIÊM TRỌNG
// Khách hàng không có voucher (nhập số 0 hoặc chuỗi rỗng ""), hệ thống vẫn có thể bị "lừa"
console.log("Test Case 2 (0 == false):", checkDiscount("VIP", 0, 600)); 
// Case 3: Nhập null hoặc undefined cho voucher
console.log("Test Case 3 (null):", checkDiscount("VIP", null, 600));
// Case 4: Nhập chuỗi "1" thay vì số 1
console.log("Test Case 4 (String '1'):", checkDiscount("VIP", "1", 600));
// Case 5: Nhập chuỗi "true"
console.log("Test Case 5 (String 'true'):", checkDiscount("VIP", "true", 600));
// Case 6: Nhập chuỗi chỉ chứa dấu cách
console.log("Test Case 6 (Whitespace):", checkDiscount("VIP", "   ", 600));
// Case 7: Nhập giá trị NaN
console.log("Test Case 7 (NaN):", checkDiscount("VIP", NaN, 600));
// Case 8: ADMIN không có voucher
console.log("Test Case 8 (ADMIN without voucher):", checkDiscount("ADMIN", "", 100));
// Case 9: VIP có voucher nhưng đơn hàng dưới 500
console.log("Test Case 9 (VIP order < 500):", checkDiscount("VIP", "VIP2026", 400));
// Case 10: MEMBER có đơn hàng trên 1000 nhưng không có voucher
console.log("Test Case 10 (MEMBER without voucher):", checkDiscount("MEMBER", "", 1200));
// Case 11: MEMBER có đơn hàng dưới 1000
console.log("Test Case 11 (MEMBER order < 1000):", checkDiscount("MEMBER", "VIP2026", 800));
// Case 12: Vai trò không hợp lệ
console.log("Test Case 12 (Unknown role):", checkDiscount("GUEST", "VIP2026", 1200));