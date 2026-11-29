# MATH MASTER 9 – Hệ Thống Học Toán Thông Minh

Ứng dụng học Toán lớp 9 toàn diện từ kiến thức cơ bản đến nâng cao, phục vụ ôn luyện và thi thử tuyển sinh vào lớp 10.

## Tính năng nổi bật

1. **Trang chủ (Dashboard)**: Theo dõi chuỗi ngày học, tỷ lệ chính xác, tiến độ bài giảng, điểm thi thử gần nhất và biểu đồ 7 ngày.
2. **Lộ trình học 5 chặng**: Đi từ nền tảng Căn thức & Hằng đẳng thức đến Rút gọn, Hàm số, Phương trình – Hệ phương trình, Hình học đường tròn và Đề tổng hợp thi vào 10.
3. **Kho công thức Toán 9**:
   - Đầy đủ **7 Hằng đẳng thức đáng nhớ** (giải thích, nhận dạng, ví dụ, bài tập thực hành, lỗi sai thường gặp).
   - Đầy đủ **11 Công thức biến đổi căn thức** (công thức tổng quát, điều kiện áp dụng, giải thích ký hiệu, ví dụ, bài tập).
   - Cho phép giáo viên và học sinh chỉnh sửa, khôi phục gốc hoặc bổ sung công thức mới.
4. **Kho Bài giảng (14+ chuyên đề)**: Bao phủ đầy đủ chương trình Toán 9, có bài kiểm tra nhanh cuối bài và tính năng thêm bài giảng mới.
5. **Gia sư giải Toán thông minh (Offline 7 bước)**: Giải chi tiết không bỏ qua phép biến đổi trung gian theo đúng cấu trúc 7 bước (Phân tích đề → Công thức → Biến đổi → Giải thích từng bước → Kết luận → Mẹo làm nhanh → Bài tập tương tự).
6. **Ngân hàng bài tập**: 4 mức độ (`Dễ`, `Trung bình`, `Khá`, `Nâng cao`) với 7 dạng toán, ẩn đáp án mặc định, nút **Xem gợi ý** và **Xem lời giải**, hỗ trợ thêm bài tập mới.
7. **Thi thử vào lớp 10**: Hỗ trợ đề `45 phút`, `60 phút`, `90 phút` và `Đề tổng hợp thi vào 10` (tạo mã đề ngẫu nhiên), đồng hồ đếm ngược, tự động chấm điểm trắc nghiệm và mở lời giải chi tiết sau khi nộp bài.
8. **Thống kê học tập & Cài đặt**: Biểu đồ tiến độ theo ngày/tuần, nhật ký câu làm sai, Light/Dark Mode, chế độ tối ưu máy cấu hình thấp, lưu tiến độ bằng `localStorage`, xuất/nhập file sao lưu `.json` và hoạt động Offline sau khi tải.

## Cài đặt & Chạy cục bộ

```bash
npm install
npm run dev
```

## Build Production

```bash
npm run build
```

## Deploy qua GitHub Pages

Repository đã cấu hình sẵn workflow tại `.github/workflows/deploy.yml`. Trong GitHub **Settings → Pages → Build and deployment**, chọn **Source: GitHub Actions** để tự động phát hành bản build `dist/` mỗi khi push lên nhánh `main`.
