# 1. Copy đề và mô tả không code, đóng vai trò làm mentor chỉ cho tôi các bước cần thực hiện.
## Response
Được. Tôi sẽ đóng vai Mentor, còn bạn là Software Engineer của TechBugs. Tôi sẽ không viết code thay bạn, mà chia bài thành từng giai đoạn. Bạn hoàn thành từng giai đoạn, gửi kết quả cho tôi, tôi sẽ review và đặt câu hỏi như Tech Lead.
Lộ trình thực hiện bài TechBugs
Tiến độ bài thực hành
6 giai đoạn

1. Giai đoạn 1 – Phân tích lỗi
   
   Xác định nguyên nhân hệ thống chấp nhận mã giảm giá không hợp lệ.
   Chưa bắt đầu
2. Giai đoạn 2 – Kiểm tra ép kiểu
   
   Phân biệt ==, === và phân tích các trường hợp đầu vào nguy hiểm.
   Chưa bắt đầu
3. Giai đoạn 3 – Thiết kế test cases
   
   Xây dựng dữ liệu kiểm thử cho hệ thống mã VIP.
   Chưa bắt đầu
4. Giai đoạn 4 – Phân tích logic điều kiện
   
   Phân rã các điều kiện if-else lồng nhau.
   Chưa bắt đầu
5. Giai đoạn 5 – Refactor
   
   Chọn cách sử dụng &&, ||, toán tử ba ngôi ?: phù hợp.
   Chưa bắt đầu
6. Giai đoạn 6 – Kiểm thử và bảo vệ
   
   Kiểm tra kết quả, giải thích lựa chọn và trả lời Tech Lead.
   Chưa bắt đầu

Giai đoạn 1: Phân tích lỗi (chưa viết code)
Trước tiên, bạn cần hiểu vấn đề trước khi sửa.
Nhiệm vụ 1.1 – Phân tích cơ chế ép kiểu
Hãy tự suy nghĩ về các trường hợp sau:
Giá trị A	Giá trị B	Kết quả với ==
0	""	?
0	"0"	?
1	"1"	?
false	0	?
null	undefined	?

Câu hỏi Mentor:
1. Tại sao JavaScript có thể coi một chuỗi và một số là bằng nhau?
2. Điều gì xảy ra khi sử dụng == để xác thực mã giảm giá?
3. Tại sao === an toàn hơn trong trường hợp này?
Nhiệm vụ 1.2 – Phân loại dữ liệu đầu vào
Hãy phân loại những dữ liệu sau thành hai nhóm:
- Hợp lệ: mã VIP được nhập đúng định dạng và đúng giá trị.
- Không hợp lệ: dữ liệu rỗng, sai kiểu hoặc không đúng mã.
Dữ liệu thử nghiệm:
Test case	Input
TC01	"VIP2026"
TC02	""
TC03	0
TC04	"0"
TC05	null
TC06	undefined
TC07	"vip2026"
TC08	"VIP2026 "

Lưu ý: "VIP2026" và "vip2026" có khác biệt về chữ hoa/chữ thường. Bạn cần xác định chính sách xác thực của hệ thống.

Giai đoạn 2: Chuẩn bị tư duy refactoring
Trước khi đụng vào các câu lệnh điều kiện, bạn cần nắm ba toán tử:

| Toán tử | Ý nghĩa | Câu hỏi cần trả lời |
|---|---|---|
| && | AND – Và | Tất cả điều kiện có phải đúng? |
| || | OR – Hoặc | Chỉ cần một điều kiện đúng? |
| ?: | Ternary | Chọn một trong hai kết quả? |

Ví dụ về tư duy nghiệp vụ (không phải code):

Một khách hàng được giảm giá nếu:
- Là thành viên VIP.
- Đơn hàng đạt tối thiểu 500.000 đồng.
- Mã giảm giá hợp lệ.
Bạn cần xác định điều kiện nào kết hợp bằng AND, điều kiện nào cần OR và trường hợp nào phù hợp với toán tử ba ngôi.
Giai đoạn 3: Những gì bạn cần nộp
Khi hoàn thành bài, sản phẩm nên có:
- [ ] Phân tích nguyên nhân lỗi ép kiểu.
- [ ] Bảng test cases trước và sau khi sửa.
- [ ] Phiên bản logic điều kiện ban đầu.
- [ ] Phiên bản đã refactor.
- [ ] Giải thích lý do lựa chọn toán tử.
- [ ] Kết quả kiểm thử.

Bắt đầu ngay: Bài kiểm tra đầu tiên
Tôi chưa muốn bạn viết code. Hãy trả lời 3 câu hỏi sau để kiểm tra xem bạn đã hiểu đúng bản chất chưa.
Mentor checkpoint 01

0/3 câu

Câu 1. Vì sao 0 == "" có thể trả về true trong JavaScript?

Vì JavaScript tự động ép kiểu khi dùng ==

Vì chuỗi rỗng luôn bằng số 0 ở mọi ngôn ngữ

Vì == chỉ so sánh địa chỉ bộ nhớ



Câu 2. Toán tử nào nên dùng để kiểm tra mã VIP chính xác cả giá trị lẫn kiểu dữ liệu?

=

==

===



Câu 3. Một khách hàng phải là VIP VÀ đơn hàng đạt 500.000 đồng. Toán tử logic phù hợp là gì?

||

&&

?:


Nộp câu trả lời
Nguyên tắc làm việc: Tôi sẽ không đưa đáp án hoặc code refactor trước khi bạn tự phân tích. Sau mỗi giai đoạn, tôi sẽ review, chỉ ra lỗ hổng tư duy và giao nhiệm vụ tiếp theo giống quy trình code review thực tế.

# 2. Copy code mẫu 
## Response
Tốt. Đây chính là Legacy Code mà bạn cần xử lý. Tôi sẽ review nó như một Tech Lead, nhưng chưa đưa code sửa cho bạn.

Trước tiên, có một điểm quan trọng: Code hiện tại có cả lỗi bảo mật, lỗi thiết kế logic và vấn đề Clean Code. Bạn cần tách chúng ra, không nên sửa tất cả cùng lúc.
1. Phân tích Legacy Code
Hãy chia hàm checkDiscount() thành 3 luồng nghiệp vụ:
Luồng 1: ADMIN
Ưu tiên cao nhất
- Nếu userRole là ADMIN → giảm giá 50%.
- Không cần kiểm tra voucher hoặc orderTotal.
Luồng 2: VIP
- Nếu userRole là VIP → kiểm tra voucher.
- Nếu voucher hợp lệ → kiểm tra orderTotal.
- Đạt 500 → giảm 30%.
- Không đạt → thông báo chưa đủ điều kiện.
Luồng 3: MEMBER / Khách hàng thường
- Nếu orderTotal từ 1000 trở lên → giảm 10%.
- Nếu thấp hơn → không giảm giá.
Lưu ý: Code hiện tại coi mọi role không phải ADMIN hoặc VIP là Member. Đây là một giả định nghiệp vụ bạn cần xác nhận, không nên mặc định giữ nguyên nếu hệ thống có nhiều loại role.
2. Phân tích lỗi bảo mật
Đây là phần quan trọng nhất của bài.

Hãy quan sát điều kiện:

voucherCode == true

JavaScript có cơ chế ép kiểu ngầm định khi sử dụng ==.
Input	So sánh với true bằng ==	Kết quả
1	1 == true	true
"1"	"1" == true	true
"true"	"true" == true	false
true	true == true	true
0	0 == true	false
""	"" == true	false
null	null == true	false
undefined	undefined == true	false
Một điểm tôi muốn bạn chú ý: Comment trong code mẫu nói số 0 hoặc chuỗi rỗng có thể qua mặt hệ thống. Nhưng với chính điều kiện voucherCode == true hiện tại, hai giá trị này không được chấp nhận.

Đây là điều bạn cần phân biệt giữa mô tả bài toán và hành vi thực tế của code.
3. Nhiệm vụ thực hành số 1
Chưa refactor. Hãy thực hiện một cuộc kiểm toán nhỏ.

Nhiệm vụ A – Xác định kết quả thực tế

Điền kết quả trả về của hàm với 8 trường hợp sau:
Test	Role	Voucher	Order
TC01	ADMIN	null	100
TC02	VIP	1	600
TC03	VIP	"1"	600
TC04	VIP	"true"	600
TC05	VIP	0	600
TC06	VIP	true	400
TC07	MEMBER	null	1200
TC08	GUEST	null	500
Nhiệm vụ B – Đề xuất cách sửa

Trả lời bằng lời, không cần code:
1. Tại sao nên thay == bằng ===?
2. Nếu thay voucherCode == true bằng voucherCode === true, những input nào được chấp nhận?
3. Nếu khách hàng nhập mã "VIP2026" thì điều kiện hiện tại có đáp ứng được không? Vì sao?
4. Theo bạn, nên kiểm tra role trước hay voucher trước? Vì sao?
5. Trong hàm này, điều kiện nào có thể được kết hợp bằng &&?
4. Tiêu chuẩn nghiệm thu của tôi
Chưa chuyển giai đoạn
Tôi chỉ cho bạn chuyển sang Refactoring khi bạn:
- Hiểu chính xác hành vi của code cũ.
- Phân biệt được lỗi == và ===.
- Nhận diện được sự khác biệt giữa kiểm tra boolean và xác thực mã voucher thực tế.
- Hiểu thứ tự ưu tiên ADMIN → VIP → MEMBER.
Bây giờ hãy làm nhiệm vụ A và B. Gửi câu trả lời của bạn, tôi sẽ review như một buổi Code Review tại TechBugs.

# 3. Giải thích cho tôi khái niệm Type Coercion trong JavaScript. Tại sao biểu thức 0 == false lại trả về true?
## Response
1. Type Coercion là gì?
Type Coercion (ép kiểu dữ liệu) là cơ chế JavaScript tự động hoặc chủ động chuyển đổi một giá trị từ kiểu dữ liệu này sang kiểu dữ liệu khác để thực hiện một phép toán hoặc phép so sánh.

Có 2 loại:
- Implicit Coercion (ép kiểu ngầm định): JavaScript tự động chuyển đổi kiểu dữ liệu.
- Explicit Coercion (ép kiểu tường minh): Lập trình viên chủ động chuyển đổi bằng các hàm như Number(), String(), Boolean().
Ví dụ:
// Implicit Coercion
console.log("5" + 2); // "52"

// Explicit Coercion
console.log(Number("5") + 2); // 7


2. Tại sao 0 == false trả về true?
Nguyên nhân là do toán tử == (Loose Equality) cho phép JavaScript tự động ép kiểu dữ liệu trước khi so sánh.

Xét biểu thức:
console.log(0 == false); // true


JavaScript thực hiện quá trình sau:
Bước 1: Nhận diện kiểu dữ liệu
- 0 có kiểu Number.
- false có kiểu Boolean.
0

Number

false

Boolean


JavaScript tự động ép false thành 0.

0

Number

==
0

Number


Kết quả: true
Vì 0 == 0 là đúng.

3. Phân biệt == và ===
Đây là kiến thức rất quan trọng khi lập trình JavaScript.
Toán tử	Ý nghĩa	Ví dụ
==	So sánh giá trị sau khi có thể ép kiểu	0 == false → true
===	So sánh cả giá trị và kiểu dữ liệu	0 === false → false

Một số ví dụ khác:
console.log(5 == "5");    // true
console.log(5 === "5");   // false

console.log(1 == true);   // true
console.log(1 === true);  // false

console.log(null == undefined);  // true
console.log(null === undefined); // false


Lời khuyên: Trong thực tế, nên ưu tiên sử dụng === và !== để tránh những lỗi phát sinh do JavaScript tự động ép kiểu.

4. Kiểm tra kiến thức
Câu 1. Kết quả của biểu thức 1 == true là gì?

true

false

undefined



Câu 2. Kết quả của biểu thức '10' === 10 là gì?

true

false

10



Câu 3. Hàm nào dùng để chủ động chuyển chuỗi thành số?

String()

Number()

Boolean()


Kiểm tra đáp án
Ghi nhớ khi bảo vệ bài CodeGym: == cho phép ép kiểu ngầm định trước khi so sánh, còn === so sánh nghiêm ngặt cả kiểu dữ liệu lẫn giá trị.

# 4. Tạo cho tôi vài case kiểm thử dựa vào case đã cho sẵn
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
