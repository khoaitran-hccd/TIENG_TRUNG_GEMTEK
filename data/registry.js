/**
 * DANH SÁCH CÁC CHỦ ĐỀ HỌC TẬP (7 CHỦ ĐỀ)
 * -------------------------------------------------------------------------
 * Hướng dẫn thêm chủ đề mới:
 * 1. Tạo file dữ liệu mới trong `data/topics/topic-0X-ten-chu-de.js`
 *    theo đúng cấu trúc của `topic-01-cong-xuong.js`.
 * 2. Thêm thông tin chủ đề vào mảng `window.COURSE_REGISTRY` bên dưới
 *    và đổi `status: "ready"`, chỉ định `file: "data/topics/..."`.
 */
window.COURSE_REGISTRY = [
  {
    id: "topic-01",
    number: 1,
    title: "Giao Tiếp Công Xưởng (97)",
    subtitle: "Sản xuất, Điểm danh, Quản lý Vật liệu SMT, QC & Báo cáo Chủ quản",
    icon: "🏭",
    sessionsCount: 5,
    hoursLabel: "Lộ trình 6 buổi",
    status: "ready",
    file: "data/topics/topic-01-cong-xuong.js"
  },
  {
    id: "topic-02",
    number: 2,
    title: "Chủ đề 2 (Sắp cập nhật)",
    subtitle: "Có thể bổ sung nội dung chuyên đề tiếp theo tại data/topics/",
    icon: "⚙️",
    sessionsCount: 0,
    hoursLabel: "Đang biên soạn",
    status: "upcoming",
    file: ""
  },
  {
    id: "topic-03",
    number: 3,
    title: "Chủ đề 3 (Sắp cập nhật)",
    subtitle: "Chủ đề mở rộng trong lộ trình 7 chuyên đề giao tiếp",
    icon: "📦",
    sessionsCount: 0,
    hoursLabel: "Đang biên soạn",
    status: "upcoming",
    file: ""
  },
  {
    id: "topic-04",
    number: 4,
    title: "Chủ đề 4 (Sắp cập nhật)",
    subtitle: "Chủ đề mở rộng trong lộ trình 7 chuyên đề giao tiếp",
    icon: "🔧",
    sessionsCount: 0,
    hoursLabel: "Đang biên soạn",
    status: "upcoming",
    file: ""
  },
  {
    id: "topic-05",
    number: 5,
    title: "Chủ đề 5 (Sắp cập nhật)",
    subtitle: "Chủ đề mở rộng trong lộ trình 7 chuyên đề giao tiếp",
    icon: "📊",
    sessionsCount: 0,
    hoursLabel: "Đang biên soạn",
    status: "upcoming",
    file: ""
  },
  {
    id: "topic-06",
    number: 6,
    title: "Chủ đề 6 (Sắp cập nhật)",
    subtitle: "Chủ đề mở rộng trong lộ trình 7 chuyên đề giao tiếp",
    icon: "🛡️",
    sessionsCount: 0,
    hoursLabel: "Đang biên soạn",
    status: "upcoming",
    file: ""
  },
  {
    id: "topic-07",
    number: 7,
    title: "Chủ đề 7 (Sắp cập nhật)",
    subtitle: "Chủ đề mở rộng trong lộ trình 7 chuyên đề giao tiếp",
    icon: "🤝",
    sessionsCount: 0,
    hoursLabel: "Đang biên soạn",
    status: "upcoming",
    file: ""
  }
];
