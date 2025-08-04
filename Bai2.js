const a = 5;
const arr = [1, 2, 3];

// Thử thay đổi giá trị của a
a = 10; //  Lỗi

// Thêm phần tử mới vào mảng
arr.push(4); //  Không lỗi

console.log("arr sau khi thêm phần tử:", arr);
//Biến a là một số nguyên, được gán bằng const.
//Khi dùng const cho kiểu dữ liệu nguyên thủy (số, chuỗi, boolean, v.v...), giá trị đó không thể thay đổi sau khi gán
//Biến arr là một đối tượng (mảng). const đảm bảo bạn không thể gán lại arr thành một mảng khác,
//nhưng vẫn có thể thay đổi nội dung bên trong mảng đó, như thêm, xóa, hoặc sửa phần tử.