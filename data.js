// Dữ liệu lọc SGK Tin học 6-7-8-9 (KNTT) đối chiếu Đề cương Nghị định 93 (tai-lieu_nghi-dinh-93.pdf)
window.SGK_FILTER = [
  {
    grade: "6",
    title: "Tin học 6 (Kết nối tri thức) — Học 4 bài trọng tâm",
    keep: [
      { lesson: "Bài 4: Mạng máy tính", pages: "Trang 18–21", pageCount: 4, pdf: "sgk/tin6_bai04_mang_may_tinh.pdf", file: "tinhoc6_tuan06_Bai04_Mang-may-tinh_Tiet06.docx", core: "Khái niệm mạng máy tính, 3 thành phần (thiết bị đầu cuối, thiết bị kết nối, phần mềm mạng), lợi ích chia sẻ dữ liệu/thiết bị." },
      { lesson: "Bài 5: Internet", pages: "Trang 22–25", pageCount: 4, pdf: "sgk/tin6_bai05_internet.pdf", file: "tinhoc6_tuan09..10_Bai05_Internet", core: "Đặc điểm chính của Internet (toàn cầu, không thuộc quyền sở hữu của ai, giao thức chung), dịch vụ cơ bản." },
      { lesson: "Bài 16: Các cấu trúc điều khiển", pages: "Trang 74–77", pageCount: 4, pdf: "sgk/tin6_bai16_cau_truc_dieu_khien.pdf", file: "tinhoc6_tuan30..32_Bai16_Cac-cau-truc-dieu-khien", core: "3 cấu trúc điều khiển: Tuần tự, Rẽ nhánh (dạng thiếu & đủ), Lặp; vẽ/đọc sơ đồ khối." },
      { lesson: "Bài 17: Chương trình máy tính", pages: "Trang 78–81", pageCount: 4, pdf: "sgk/tin6_bai17_chuong_trinh_may_tinh.pdf", file: "tinhoc6_tuan33_Bai17_Chuong-trinh-may-tinh", core: "Khái niệm chương trình máy tính, mối quan hệ Thuật toán -> Chương trình, chạy chương trình Scratch đơn giản." }
    ],
    skip: "Bài 1–3 (Thông tin, dữ liệu), Bài 6–15 (WWW, Tìm kiếm, Email, An toàn thông tin, Sơ đồ tư duy, Soạn thảo văn bản Word)."
  },
  {
    grade: "7",
    title: "Tin học 7 (Kết nối tri thức) — Học 5 bài trọng tâm",
    keep: [
      { lesson: "Bài 1: Thiết bị vào - ra", pages: "Trang 5–9", pageCount: 5, pdf: "sgk/tin7_bai01_thiet_bi_vao_ra.pdf", file: "tinhoc7_tuan01_Bai01_Thiet-bi-vao-ra_Tiet01.docx", core: "Phân biệt thiết bị vào, thiết bị ra, thiết bị vừa vào vừa ra (màn hình cảm ứng), kết nối an toàn thiết bị." },
      { lesson: "Bài 2: Phần mềm máy tính", pages: "Trang 10–12", pageCount: 3, pdf: "sgk/tin7_bai02_phan_mem_may_tinh.pdf", file: "tinhoc7_tuan02_Bai02_Phan-mem-may-tinh_Tiet01.docx", core: "Phân biệt phần mềm hệ thống (Hệ điều hành) vs phần mềm ứng dụng; chức năng HĐH; phần mềm nguồn mở vs thương mại." },
      { lesson: "Bài 3: Quản lý dữ liệu trong máy tính", pages: "Trang 13–17", pageCount: 5, pdf: "sgk/tin7_bai03_quan_ly_du_lieu.pdf", file: "tinhoc7_tuan03..04_Bai03_Quan-ly-du-lieu-trong-may-tinh", core: "Tổ chức cây thư mục, đường dẫn, quy tắc đặt tên tệp/thư mục, phần mở rộng tệp, sao lưu & bảo vệ dữ liệu." },
      { lesson: "Bài 14: Thuật toán tìm kiếm tuần tự", pages: "Trang 71–73", pageCount: 3, pdf: "sgk/tin7_bai14_tim_kiem_tuan_tu.pdf", file: "tinhoc7_tuan29_Bai14_Thuat-toan-tim-kiem-tuan-tu", core: "Áp dụng cho mọi dãy (chưa sắp xếp), duyệt từ đầu đến cuối, đếm số bước so sánh, bảng chạy tay." },
      { lesson: "Bài 15: Thuật toán tìm kiếm nhị phân", pages: "Trang 74–77", pageCount: 4, pdf: "sgk/tin7_bai15_tim_kiem_nhi_phan.pdf", file: "tinhoc7_tuan30_Bai15_Thuat-toan-tim-kiem-nhi-pha", core: "Điều kiện BẮT BUỘC dãy đã sắp xếp, chia đôi liên tiếp (left, right, mid), ưu điểm tốc độ O(log n)." }
    ],
    skip: "Bài 4–5 (Mạng xã hội, Ứng xử trên mạng), Bài 6–13 (Excel cơ bản & PowerPoint), Bài 16 (Thuật toán sắp xếp — đề cương NĐ 93 chỉ ghi Thuật toán tìm kiếm)."
  },
  {
    grade: "8",
    title: "Tin học 8 (Kết nối tri thức) — Học 3 bài trọng tâm",
    keep: [
      { lesson: "Bài 5: Sử dụng bảng tính giải quyết bài toán thực tế", pages: "Trang 21–26", pageCount: 6, pdf: "sgk/tin8_bai05_bang_tinh_thuc_te.pdf", file: "tinhoc8_tuan06..07_Bai05_Su-dung-bang-tinh-giai-quyet-bai-toan-thuc-te", core: "Địa chỉ tương đối (A1), tuyệt đối ($A$1), hỗn hợp ($A1/A$1); vận dụng hàm SUM, AVERAGE, MIN, MAX, IF, COUNTIF, SUMIF vào bài toán thực tế." },
      { lesson: "Bài 6: Sắp xếp và lọc dữ liệu", pages: "Trang 27–31", pageCount: 5, pdf: "sgk/tin8_bai06_sap_xep_loc_du_lieu.pdf", file: "tinhoc8_tuan08,10_Bai06_Sap-xep-va-loc-du-lieu", core: "Sắp xếp 1 hoặc nhiều tiêu chí (Sort), lọc dữ liệu theo điều kiện (AutoFilter, Top 10, lọc số/văn bản)." },
      { lesson: "Bài 7: Trình bày dữ liệu bằng biểu đồ", pages: "Trang 32–35", pageCount: 4, pdf: "sgk/tin8_bai07_bieu_do.pdf", file: "tinhoc8_tuan11..12_Bai07_Trinh-bay-du-lieu-bang-bieu-do", core: "Chọn đúng loại biểu đồ (Cột so sánh, Đường xu hướng thời gian, Tròn tỷ lệ %) và các thành phần biểu đồ." }
    ],
    skip: "Bài 1–4 (Lược sử, thông tin số, đạo đức số), Bài 8a–11a (Word/PowerPoint nâng cao), Bài 12–16 (Lập trình Scratch/hướng nghiệp — chỉ xem thêm để bổ trợ cho Tin 9)."
  },
  {
    grade: "9",
    title: "Tin học 9 (Kết nối tri thức) — Học 3 bài trọng tâm + Python/C++",
    keep: [
      { lesson: "Bài 14: Giải quyết vấn đề", pages: "Trang 76–78", pageCount: 3, pdf: "sgk/tin9_bai14_giai_quyet_van_de.pdf", file: "tinhoc9_tuan27..28_Bai14_Giai-quyet-van-de", core: "Quy trình giải quyết vấn đề bằng máy tính: Tìm hiểu vấn đề -> Xây dựng giải pháp/thuật toán -> Cài đặt -> Kiểm thử & đánh giá." },
      { lesson: "Bài 15: Bài toán tin học", pages: "Trang 79–82", pageCount: 4, pdf: "sgk/tin9_bai15_bai_toan_tin_hoc.pdf", file: "tinhoc9_tuan29..30_Bai15_Bai-toan-tin-hoc", core: "Xác định Input, Output, cấu trúc dữ liệu và thuật toán cho các bài toán phổ thông." },
      { lesson: "Bài 16: Thực hành lập chương trình máy tính", pages: "Trang 83–86", pageCount: 4, pdf: "sgk/tin9_bai16_thuc_hanh_lap_trinh.pdf", file: "tinhoc9_tuan31..32_Bai16_Thuc-hanh-Lap-chuong-trinh", core: "Viết code hoàn chỉnh bằng Python hoặc C/C++ (số học, mảng/danh sách, tìm kiếm, sắp xếp, xâu ký tự) kèm bộ test." }
    ],
    skip: "Bài 1–8 (Thế giới số, pháp lí, phần mềm mô phỏng, sơ đồ tư duy), Bài 17 (Nghề nghiệp). Lưu ý xem thêm Bài 10a–12a (COUNTIF, SUMIF, IF) nếu muốn chắc phần bảng tính."
  }
];

window.EXAM_BANK = {
  meta: {
    title: "Luyện Thi Tuyển Dụng GV Tin Học THCS - Quảng Ngãi 2026 (NĐ 93)",
    durationMinutes: 180,
    totalPoints: 100,
    passScore: 50
  },

  // ==================== CÂU I.1: CHUYÊN MÔN TIN HỌC 6-7-8 (25 ĐIỂM) ====================
  cau1_ly_thuyet_thcs: [
    {
      id: "c1_tin7_tim_kiem_va_thiet_bi",
      source: "Tin học 7: Thiết bị vào-ra, Phần mềm máy tính & Thuật toán tìm kiếm",
      points: 25,
      prompt: "Anh/chị hãy trình bày:\n1. Phân biệt thiết bị vào, thiết bị ra và phân biệt phần mềm hệ thống với phần mềm ứng dụng (lấy ví dụ minh họa cho mỗi loại).\n2. Trình bày ý tưởng và điều kiện áp dụng của thuật toán Tìm kiếm tuần tự và Tìm kiếm nhị phân. Cho dãy A = [4, 9, 13, 19, 24, 31, 45, 58]. Mô phỏng từng bước tìm giá trị x = 31 bằng thuật toán Tìm kiếm nhị phân.",
      rubric: [
        { label: "Phân biệt đúng thiết bị vào, thiết bị ra (có ví dụ thiết bị vừa vào vừa ra như màn hình cảm ứng)", weight: 5, keywords: ["thiết bị vào", "thiết bị ra", "chuột", "bàn phím", "màn hình"] },
        { label: "Phân biệt đúng phần mềm hệ thống (Hệ điều hành) và phần mềm ứng dụng", weight: 5, keywords: ["phần mềm hệ thống", "hệ điều hành", "phần mềm ứng dụng"] },
        { label: "Nêu đúng điều kiện áp dụng: tuần tự (mọi dãy) vs nhị phân (dãy đã sắp xếp)", weight: 5, keywords: ["sắp xếp", "tuần tự", "nhị phân"] },
        { label: "Mô phỏng chính xác từng bước tìm x = 31 trên A (chỉ rõ left, right, mid, giá trị so sánh)", weight: 7, keywords: ["mid", "left", "right", "19", "31"] },
        { label: "Kết luận đúng vị trí tìm thấy và số bước thực hiện", weight: 3, keywords: ["vị trí", "chỉ số", "bước"] }
      ],
      sampleAnswer: `1. Thiết bị vào - ra & Phần mềm máy tính (Tin học 7):
- Thiết bị vào: Thu nhận thông tin từ ngoài đưa vào máy tính (bàn phím, chuột, micro, máy quét).
- Thiết bị ra: Xuất thông tin từ máy tính ra ngoài cho người dùng (màn hình, loa, máy in, máy chiếu). Màn hình cảm ứng là thiết bị vừa vào vừa ra.
- Phần mềm hệ thống: Điều khiển, quản lý phần cứng và làm nền tảng cho phần mềm khác chạy (Windows, Linux, macOS).
- Phần mềm ứng dụng: Hỗ trợ người dùng thực hiện công việc cụ thể (Word, Excel, Python IDLE, trình duyệt web).

2. Thuật toán tìm kiếm:
- Tìm kiếm tuần tự: Áp dụng cho mọi danh sách (chưa cần sắp xếp), duyệt lần lượt từ đầu đến cuối.
- Tìm kiếm nhị phân: Chỉ áp dụng khi danh sách ĐÃ SẮP XẾP, mỗi bước so sánh với phần tử giữa (mid) để loại bỏ một nửa dãy.
- Mô phỏng tìm x = 31 trên A = [4, 9, 13, 19, 24, 31, 45, 58] (chỉ số 0..7):
  + Bước 1: left = 0, right = 7 -> mid = (0+7)//2 = 3. A[3] = 19 < 31 -> bỏ nửa trái, left = 4.
  + Bước 2: left = 4, right = 7 -> mid = (4+7)//2 = 5. A[5] = 31 == 31 -> Tìm thấy tại chỉ số 5 (vị trí thứ 6) sau 2 bước so sánh.`
    },
    {
      id: "c1_tin7_quan_ly_du_lieu",
      source: "Tin học 7: Quản lý dữ liệu trong máy tính (Cây thư mục, tệp, sao lưu)",
      points: 25,
      prompt: "Anh/chị hãy trình bày:\n1. Khái niệm tệp, thư mục, cấu trúc cây thư mục và quy tắc đặt tên tệp/thư mục hợp lý để quản lý dữ liệu khoa học.\n2. Cho tình huống: Giáo viên Tin học cần lưu giáo án, đề kiểm tra và bảng điểm của 4 khối 6, 7, 8, 9 trong năm học 2026–2027. Hãy vẽ/mô tả cây thư mục hợp lý trên ổ D: và nêu các biện pháp bảo vệ, sao lưu dữ liệu an toàn.",
      rubric: [
        { label: "Phân biệt đúng tệp (file), phần mở rộng (.docx, .xlsx, .py) và thư mục (folder)", weight: 6, keywords: ["tệp", "thư mục", "phần mở rộng", "docx"] },
        { label: "Nêu đúng quy tắc đặt tên tệp/thư mục (ngắn gọn, có nghĩa, không dấu/ký tự đặc biệt, dễ tìm kiếm)", weight: 5, keywords: ["đặt tên", "ý nghĩa", "ký tự", "tìm kiếm"] },
        { label: "Thiết kế đúng cây thư mục phân cấp logic (theo năm học -> khối lớp -> loại tài liệu)", weight: 8, keywords: ["d:", "khối", "giáo án", "kiểm tra", "bảng điểm"] },
        { label: "Nêu được ít nhất 3 biện pháp bảo vệ & sao lưu (backup ổ cứng ngoài/Cloud, phần mềm diệt virus, phân quyền/mật khẩu)", weight: 6, keywords: ["sao lưu", "backup", "cloud", "virus", "mật khẩu"] }
      ],
      sampleAnswer: `1. Tệp, thư mục và quy tắc đặt tên:
- Tệp (File): Đơn vị cơ bản lưu trữ thông tin trên thiết bị nhớ, gồm phần tên và phần mở rộng (VD: .docx, .xlsx, .py, .pdf) cho biết định dạng tệp.
- Thư mục (Folder): Nơi chứa tệp và các thư mục con, tổ chức theo cấu trúc hình cây (phân cấp).
- Quy tắc đặt tên: Rõ ràng, phản ánh đúng nội dung, thống nhất (VD: Tin6_Tuan01_Bai01.docx), tránh các ký tự cấm (/ \\ : * ? " < > |).

2. Cây thư mục đề xuất trên ổ D:\\:
D:\\NamHoc_2026_2027\\
  ├── Khoi_6\\ (Giao_An, De_Kiem_Tra, Bang_Diem)
  ├── Khoi_7\\ (Giao_An, De_Kiem_Tra, Bang_Diem)
  ├── Khoi_8\\ (Giao_An, De_Kiem_Tra, Bang_Diem)
  └── Khoi_9\\ (Giao_An, De_Kiem_Tra, Bang_Diem)

3. Biện pháp bảo vệ & sao lưu dữ liệu:
- Sao lưu định kỳ theo quy tắc 3-2-1 (USB/ổ cứng ngoài + lưu trữ đám mây Google Drive/OneDrive).
- Cài đặt phần mềm diệt virus, không mở tệp/liên kết lạ, đặt mật khẩu cho máy tính và tệp bảng điểm quan trọng.`
    },
    {
      id: "c1_tin8_bang_tinh_bieu_do",
      source: "Tin học 8: Bảng tính giải quyết bài toán thực tế, Sắp xếp/lọc & Biểu đồ",
      points: 25,
      prompt: "Anh/chị hãy trình bày:\n1. Phân biệt địa chỉ tương đối, địa chỉ tuyệt đối và địa chỉ hỗn hợp trong phần mềm bảng tính (Excel); nêu ý nghĩa và ví dụ bài toán thực tế cần dùng địa chỉ tuyệt đối.\n2. Nêu quy trình sắp xếp dữ liệu theo nhiều tiêu chí, lọc dữ liệu theo điều kiện và nguyên tắc lựa chọn 3 loại biểu đồ phổ biến (Cột, Đường, Tròn) trong Tin học 8.",
      rubric: [
        { label: "Phân biệt đúng địa chỉ tương đối (A1), tuyệt đối ($A$1), hỗn hợp ($A1/A$1)", weight: 6, keywords: ["tương đối", "tuyệt đối", "$", "hỗn hợp"] },
        { label: "Nêu đúng ví dụ thực tế dùng địa chỉ tuyệt đối (VD: ô thuế VAT, tỷ giá, đơn giá cố định)", weight: 4, keywords: ["sao chép", "cố định", "công thức"] },
        { label: "Trình bày đúng thao tác sắp xếp (Sort) và lọc dữ liệu (Filter / AutoFilter)", weight: 6, keywords: ["sort", "filter", "sắp xếp", "lọc"] },
        { label: "Nêu đúng mục đích chọn 3 loại biểu đồ: Cột (so sánh), Đường (xu hướng thời gian), Tròn (tỷ lệ %)", weight: 6, keywords: ["cột", "đường", "tròn", "so sánh", "xu hướng", "tỷ lệ"] },
        { label: "Nhắc đến các thành phần bắt buộc của biểu đồ (tiêu đề, chú giải, nhãn dữ liệu)", weight: 3, keywords: ["tiêu đề", "chú giải", "trục"] }
      ],
      sampleAnswer: `1. Địa chỉ ô tính (Tin học 8):
- Địa chỉ tương đối (B2): Tự thay đổi theo hàng/cột khi sao chép công thức.
- Địa chỉ tuyệt đối ($B$2): Giữ nguyên cả cột và hàng khi sao chép công thức.
- Địa chỉ hỗn hợp ($B2 hoặc B$2): Cố định 1 thành phần.
- Ví dụ: Tính tiền thưởng với ô F1 chứa mức thưởng 10%. Công thức tại D2 là =C2*$F$1; khi sao chép xuống D3..D50, $F$1 luôn cố định.

2. Sắp xếp, Lọc & Biểu đồ:
- Sắp xếp (Data -> Sort): Chọn cột chính, Add Level để thêm tiêu chí phụ.
- Lọc (Data -> Filter): Chọn điều kiện lọc ở mũi tên tiêu đề cột.
- Biểu đồ: Cột (so sánh độ lớn), Đường (xu hướng theo thời gian), Tròn (cơ cấu/tỷ lệ %); luôn có Tiêu đề, Chú giải và Nhãn dữ liệu rõ ràng.`
    },
    {
      id: "c1_tin8_ham_excel_thuc_te",
      source: "Tin học 8: Bài tập viết công thức Excel giải quyết bài toán thực tế",
      points: 25,
      prompt: "Cho bảng tính quản lý kết quả học tập môn Tin học gồm các cột:\n- Cột A (A2:A41): Họ và tên\n- Cột B (B2:B41): Điểm Thường xuyên\n- Cột C (C2:C41): Điểm Giữa kỳ\n- Cột D (D2:D41): Điểm Cuối kỳ\n- Cột E (E2:E41): Điểm Trung bình (ĐTB = (Thường xuyên + 2*Giữa kỳ + 3*Cuối kỳ)/6)\n- Cột F (F2:F41): Xếp loại ('Đạt' nếu ĐTB >= 5.0, ngược lại 'Chưa đạt')\nYêu cầu:\n1. Viết công thức tại E2 và F2 (có thể sao chép xuống dòng 41).\n2. Viết công thức tại ô H2 tính ĐTB cao nhất lớp, H3 đếm số học sinh 'Đạt', H4 tính tổng điểm Thường xuyên của các học sinh 'Đạt'.\n3. Nêu cách lọc ra danh sách học sinh có ĐTB >= 8.0 và loại biểu đồ phù hợp để thể hiện tỷ lệ Đạt / Chưa đạt.",
      rubric: [
        { label: "Viết đúng công thức E2: =(B2+2*C2+3*D2)/6", weight: 5, keywords: ["b2", "c2", "d2", "/6"] },
        { label: "Viết đúng công thức F2: =IF(E2>=5,\"Đạt\",\"Chưa đạt\")", weight: 5, keywords: ["if", "e2>=5", "đạt"] },
        { label: "Viết đúng H2 =MAX(E2:E41) và H3 =COUNTIF(F2:F41,\"Đạt\")", weight: 6, keywords: ["max", "countif", "e2:e41", "f2:f41"] },
        { label: "Viết đúng H4 =SUMIF(F2:F41,\"Đạt\",B2:B41)", weight: 5, keywords: ["sumif", "f2:f41", "b2:b41"] },
        { label: "Nêu đúng thao tác Filter (>= 8.0) và chọn Biểu đồ Tròn (Pie) để thể hiện tỷ lệ %", weight: 4, keywords: ["filter", "8", "tròn", "pie"] }
      ],
      sampleAnswer: `1. Công thức tại E2 và F2:
- E2: =(B2+2*C2+3*D2)/6
- F2: =IF(E2>=5, "Đạt", "Chưa đạt")
(Sau đó dùng Fill Handle kéo sao chép từ E2:F2 xuống E41:F41).

2. Công thức thống kê:
- H2 (ĐTB cao nhất): =MAX(E2:E41)
- H3 (Số HS Đạt): =COUNTIF(F2:F41, "Đạt")
- H4 (Tổng điểm TX của HS Đạt): =SUMIF(F2:F41, "Đạt", B2:B41)

3. Lọc & Biểu đồ:
- Lọc HS ĐTB >= 8.0: Chọn bảng -> Data -> Filter -> Nhấn mũi tên cột E -> Number Filters -> Greater Than Or Equal To -> nhập 8.
- Biểu đồ phù hợp nhất để thể hiện cơ cấu tỷ lệ % Đạt / Chưa đạt là Biểu đồ Tròn (Pie Chart).`
    },
    {
      id: "c1_tin6_mang_va_cau_truc_dieu_khien",
      source: "Tin học 6: Mạng máy tính & Internet, Cấu trúc điều khiển, Chương trình máy tính",
      points: 25,
      prompt: "Anh/chị hãy trình bày:\n1. Khái niệm mạng máy tính, các thành phần cơ bản của mạng máy tính và những đặc điểm chính của Internet.\n2. Trình bày 3 cấu trúc điều khiển cơ bản trong thuật toán (Tuần tự, Rẽ nhánh, Lặp) và mối quan hệ giữa Thuật toán với Chương trình máy tính (lấy ví dụ minh họa).",
      rubric: [
        { label: "Nêu đúng khái niệm mạng máy tính và 3 thành phần (đầu cuối, kết nối, phần mềm mạng)", weight: 6, keywords: ["đầu cuối", "kết nối", "phần mềm", "chia sẻ"] },
        { label: "Nêu đúng đặc điểm Internet (toàn cầu, không thuộc quyền sở hữu của ai, giao thức chung)", weight: 4, keywords: ["toàn cầu", "sở hữu", "internet"] },
        { label: "Trình bày đúng 3 cấu trúc điều khiển: Tuần tự, Rẽ nhánh (thiếu/đủ), Lặp", weight: 7, keywords: ["tuần tự", "rẽ nhánh", "lặp", "điều kiện"] },
        { label: "Giải thích đúng quan hệ Thuật toán – Chương trình máy tính", weight: 5, keywords: ["thuật toán", "chương trình", "ngôn ngữ lập trình"] },
        { label: "Có ví dụ minh họa cụ thể", weight: 3, keywords: ["ví dụ", "nếu", "thì", "lặp"] }
      ],
      sampleAnswer: `1. Mạng máy tính và Internet (Tin học 6):
- Mạng máy tính là hai hay nhiều máy tính và các thiết bị được kết nối để truyền thông tin cho nhau, chia sẻ dữ liệu và thiết bị.
- 3 thành phần: Thiết bị đầu cuối (máy tính, điện thoại), Thiết bị kết nối (cáp, Switch, Router, Wi-Fi), Phần mềm mạng (giao thức truyền tin, trình duyệt).
- Đặc điểm Internet: Kết nối toàn cầu, sử dụng bộ giao thức chung, không thuộc quyền sở hữu của cá nhân/tổ chức nào.

2. Cấu trúc điều khiển & Chương trình máy tính:
- Tuần tự: Thực hiện lần lượt từng bước.
- Rẽ nhánh: Kiểm tra điều kiện (dạng thiếu: Nếu... thì...; dạng đủ: Nếu... thì... ngược lại...).
- Lặp: Thực hiện lặp đi lặp lại thao tác cho đến khi thỏa điều kiện dừng.
- Quan hệ Thuật toán – Chương trình: Thuật toán là các bước giải quyết vấn đề; Chương trình là bản diễn đạt thuật toán bằng ngôn ngữ lập trình để máy tính thực thi.`
    }
  ],

  // ==================== CÂU I.2: LẬP TRÌNH TIN HỌC 9 PYTHON / C++ (25 ĐIỂM) ====================
  cau1_lap_trinh: [
    {
      id: "c1lt_tin9_so_nguyen_to_mang",
      source: "Tin học 9: Lập trình Python / C++ (Số nguyên tố trên danh sách)",
      points: 25,
      prompt: "Sử dụng ngôn ngữ lập trình Python (hoặc C/C++) giải bài toán:\nCho danh sách N số nguyên dương nhập từ bàn phím (cách nhau bởi dấu cách).\nYêu cầu:\n1. Xác định Input, Output và trình bày thuật toán kiểm tra số nguyên tố.\n2. Viết chương trình tính tổng các số nguyên tố trong danh sách và tìm số nguyên tố lớn nhất (nếu không có số nguyên tố nào thì in 'Khong co').\n3. Đưa ra 2 bộ test kiểm thử (Input -> Output).",
      rubric: [
        { label: "Xác định đúng Input, Output và thuật toán kiểm tra số nguyên tố (duyệt từ 2 đến căn bậc hai của n)", weight: 6, keywords: ["input", "output", "căn", "sqrt", "2"] },
        { label: "Viết đúng hàm kiểm tra số nguyên tố (xử lý đúng n < 2)", weight: 7, keywords: ["def", "return", "false", "true", "2"] },
        { label: "Đọc danh sách, lọc đúng số nguyên tố, tính tổng và tìm max chính xác", weight: 6, keywords: ["sum", "max", "for", "if"] },
        { label: "Xử lý đúng trường hợp không có số nguyên tố ('Khong co')", weight: 3, keywords: ["khong co", "else"] },
        { label: "Đưa ra đủ 2 bộ test kiểm thử hợp lệ", weight: 3, keywords: ["test", "input", "output"] }
      ],
      sampleAnswer: `1. Phân tích & Thuật toán:
- Input: Dãy N số nguyên dương. Output: Tổng và giá trị lớn nhất của các số nguyên tố (hoặc 'Khong co').
- Kiểm tra n nguyên tố: n < 2 -> Sai; duyệt i từ 2 đến int(sqrt(n)), nếu n % i == 0 -> Sai; ngược lại Đúng.

2. Chương trình Python:
import math
def la_nguyen_to(n):
    if n < 2: return False
    for i in range(2, math.isqrt(n) + 1):
        if n % i == 0: return False
    return True

arr = [int(x) for x in input().split()]
primes = [x for x in arr if la_nguyen_to(x)]
if not primes:
    print("Khong co")
else:
    print("Tong:", sum(primes), "| Max:", max(primes))

3. Bộ test:
- Test 1: 4 7 9 11 2 15 -> Tong: 20 | Max: 11
- Test 2: 1 4 6 8 9 -> Khong co`,
      testCases: [
        { stdin: "4 7 9 11 2 15", expectedContains: ["20", "11"], desc: "Dãy có số nguyên tố (7, 11, 2 -> Tổng 20, Max 11)" },
        { stdin: "1 4 6 8 9", expectedContains: ["Khong co"], desc: "Dãy không có số nguyên tố -> Khong co" }
      ]
    },
    {
      id: "c1lt_tin9_xau_ky_tu",
      source: "Tin học 9: Lập trình Python / C++ (Xử lý xâu ký tự & chuẩn hóa tên)",
      points: 25,
      prompt: "Sử dụng ngôn ngữ lập trình Python (hoặc C/C++) giải bài toán xử lý văn bản:\nNhập vào một xâu S là họ tên chưa chuẩn hóa (có thể thừa khoảng trắng ở đầu, cuối, giữa các từ và viết hoa/thường lộn xộn).\nYêu cầu:\n1. Xác định Input, Output và thuật toán chuẩn hóa xâu S (chữ cái đầu mỗi từ viết hoa, các chữ cái sau viết thường, giữa các từ chỉ có đúng 1 dấu cách).\n2. Viết chương trình thực hiện chuẩn hóa xâu S, đồng thời đếm số từ và tách riêng phần Tên (từ cuối cùng).\n3. Đưa ra 2 bộ test kiểm thử.",
      rubric: [
        { label: "Xác định đúng Input, Output và ý tưởng tách từ (split) rồi chuẩn hóa từng từ", weight: 5, keywords: ["input", "output", "split", "từ"] },
        { label: "Chuẩn hóa đúng chữ hoa đầu từ, thường phần còn lại và đúng 1 dấu cách giữa các từ", weight: 8, keywords: ["title", "capitalize", "join", "lower", "upper"] },
        { label: "Đếm đúng số từ (len(words)) và tách đúng phần Tên (words[-1])", weight: 6, keywords: ["len", "-1", "tên"] },
        { label: "Xử lý được trường hợp xâu rỗng hoặc toàn dấu cách", weight: 3, keywords: ["if", "rỗng", "not"] },
        { label: "Đưa ra đủ 2 bộ test kiểm thử", weight: 3, keywords: ["test", "input", "output"] }
      ],
      sampleAnswer: `1. Phân tích & Thuật toán:
- Input: Xâu họ tên S. Output: Xâu đã chuẩn hóa, số từ, phần Tên.
- Thuật toán: Tách xâu S thành danh sách các từ (tự động loại bỏ khoảng trắng thừa); viết hoa chữ cái đầu và viết thường các chữ còn lại cho mỗi từ; ghép lại bằng đúng 1 dấu cách; từ cuối cùng là Tên.

2. Chương trình Python:
s = input("Nhap ho ten: ").strip()
words = s.split()
if not words:
    print("Xau rong!")
else:
    norm_words = [w.capitalize() for w in words]
    print("Chuan hoa:", " ".join(norm_words))
    print("So tu:", len(norm_words))
    print("Ten:", norm_words[-1])

3. Bộ test:
- Test 1: Input: "   tRan   dUc   tInH  " -> Output: Chuan hoa: Tran Duc Tinh | So tu: 3 | Ten: Tinh
- Test 2: Input: "   " -> Output: Xau rong!`,
      testCases: [
        { stdin: "   tRan   dUc   tInH  ", expectedContains: ["Tran Duc Tinh", "3", "Tinh"], desc: "Chuẩn hóa họ tên thừa dấu cách" },
        { stdin: "   ", expectedContains: ["rong"], desc: "Xâu toàn khoảng trắng" }
      ]
    },
    {
      id: "c1lt_tin9_sap_xep_va_tim_kiem",
      source: "Tin học 9 + Tin học 7: Tự cài đặt Sắp xếp & Tìm kiếm nhị phân",
      points: 25,
      prompt: "Sử dụng ngôn ngữ lập trình Python (hoặc C/C++) giải bài toán (KHÔNG dùng hàm sort() có sẵn):\nNhập vào danh sách N số nguyên và một số nguyên X.\nYêu cầu:\n1. Trình bày thuật toán Sắp xếp nổi bọt (Bubble Sort) hoặc Sắp xếp chọn (Selection Sort).\n2. Viết chương trình tự cài đặt thuật toán sắp xếp dãy tăng dần, sau đó dùng thuật toán Tìm kiếm nhị phân kiểm tra xem X có trong dãy đã sắp xếp hay không (in vị trí tìm thấy hoặc -1).\n3. Đưa ra 2 bộ test minh họa.",
      rubric: [
        { label: "Trình bày đúng ý tưởng thuật toán sắp xếp (Bubble Sort hoặc Selection Sort)", weight: 5, keywords: ["sắp xếp", "hoán đổi", "vòng lặp", "tăng dần"] },
        { label: "Viết đúng code hàm sắp xếp tăng dần KHÔNG dùng sort()/sorted()", weight: 7, keywords: ["for", "if", "def"] },
        { label: "Viết đúng code hàm tìm kiếm nhị phân (while left <= right, mid)", weight: 7, keywords: ["while", "left", "right", "mid", "return"] },
        { label: "Kết hợp gọi hàm và xử lý in kết quả đúng", weight: 3, keywords: ["print", "-1"] },
        { label: "Đưa ra đủ 2 bộ test minh họa", weight: 3, keywords: ["test", "input", "output"] }
      ],
      sampleAnswer: `1. Thuật toán Sắp xếp nổi bọt (Bubble Sort):
- Duyệt nhiều lượt qua dãy; ở mỗi lượt, so sánh từng cặp phần tử kề nhau và hoán đổi nếu phần tử đứng trước lớn hơn phần tử đứng sau.

2. Chương trình Python:
def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]

def binary_search(a, x):
    left, right = 0, len(a) - 1
    while left <= right:
        mid = (left + right) // 2
        if a[mid] == x: return mid
        elif a[mid] < x: left = mid + 1
        else: right = mid - 1
    return -1

a = [int(k) for k in input("Nhap day: ").split()]
x = int(input("Nhap X: "))
bubble_sort(a)
print("Day sau sap xep:", a)
print("Vi tri X:", binary_search(a, x))

3. Bộ test:
- Test 1: Day: 9 2 7 4, X: 7 -> Day sau sap xep: [2, 4, 7, 9] | Vi tri X: 2
- Test 2: Day: 5 1 8, X: 3 -> Day sau sap xep: [1, 5, 8] | Vi tri X: -1`,
      testCases: [
        { stdin: "9 2 7 4\n7", expectedContains: ["[2, 4, 7, 9]", "2"], desc: "Sắp xếp tăng dần và tìm thấy X = 7 ở chỉ số 2" },
        { stdin: "5 1 8\n3", expectedContains: ["[1, 5, 8]", "-1"], desc: "Không tìm thấy X = 3 -> trả về -1" }
      ]
    }
  ],

  // ==================== CÂU II: KIẾN THỨC NGHIỆP VỤ (30 ĐIỂM) ====================
  cau2_nghiep_vu: [
    {
      id: "c2nv_5512_tin7_tim_kiem",
      source: "CV 5512 Phụ lục IV + Đánh giá Rubric (Tin học 7 - Thuật toán tìm kiếm)",
      points: 30,
      prompt: "Gắn với nội dung môn Tin học 7 trong Phần I:\n1. Thiết kế Kế hoạch bài dạy (theo Phụ lục IV Công văn 5512/BGDĐT-GDTrH) cho bài **Thuật toán tìm kiếm tuần tự** (hoặc **Thuật toán tìm kiếm nhị phân**) — thời lượng 1 tiết.\n2. Đề xuất 01 bảng tiêu chí đánh giá (Rubric) sản phẩm học tập của học sinh trong Hoạt động Luyện tập của bài học trên.",
      rubric: [
        { label: "I. Mục tiêu: Đủ Kiến thức, Năng lực (chung + đặc thù Tin học NLc), Phẩm chất", weight: 5, keywords: ["kiến thức", "năng lực", "phẩm chất", "nlc"] },
        { label: "II. Thiết bị dạy học & học liệu (thẻ số, máy chiếu, PHT, SGK KNTT)", weight: 3, keywords: ["thiết bị", "phiếu học tập", "thẻ"] },
        { label: "Hoạt động 1: Khởi động (tạo tình huống thực tiễn, đủ 4 bước)", weight: 4, keywords: ["khởi động", "mục tiêu", "nội dung", "sản phẩm"] },
        { label: "Hoạt động 2: Hình thành kiến thức mới (đủ 4 bước: Chuyển giao -> Thực hiện -> Báo cáo, thảo luận -> Kết luận, nhận định)", weight: 8, keywords: ["chuyển giao", "thực hiện", "báo cáo", "kết luận"] },
        { label: "Hoạt động 3 & 4: Luyện tập (chạy tay thuật toán) + Vận dụng thực tế", weight: 5, keywords: ["luyện tập", "vận dụng", "sản phẩm"] },
        { label: "Xây dựng được Rubric đánh giá sản phẩm thực hành có tiêu chí và mức điểm rõ ràng", weight: 5, keywords: ["rubric", "tiêu chí", "mức", "điểm"] }
      ],
      sampleAnswer: `1. KẾ HOẠCH BÀI DẠY: THUẬT TOÁN TÌM KIẾM TUẦN TỰ (TIN HỌC 7 - 1 TIẾT)
I. MỤC TIÊU:
- Kiến thức: Giải thích được thuật toán tìm kiếm tuần tự; thực hiện mô phỏng trên bộ dữ liệu nhỏ.
- Năng lực: Tự chủ, hợp tác, GQVĐ; Năng lực Tin học NLc.
- Phẩm chất: Kiên trì, cẩn thận, trung thực.

II. THIẾT BỊ: Bộ thẻ số úp ngược, máy chiếu, Phiếu học tập (PHT), SGK Tin học 7 KNTT.

III. TIẾN TRÌNH DẠY HỌC:
1. Hoạt động 1: Khởi động (5p) — Tình huống tìm quyển sách trên giá chưa sắp xếp -> 4 bước (Chuyển giao -> Thực hiện -> Báo cáo -> Kết luận).
2. Hoạt động 2: Hình thành kiến thức (20p) — Nhóm 4 HS thực hành lật thẻ số tìm số 15 -> rút ra 4 bước thuật toán -> Đủ 4 bước CV 5512.
3. Hoạt động 3: Luyện tập (12p) — Chạy tay tìm x=20 và x=9 trên dãy [12, 5, 8, 20, 3], đếm số lần so sánh.
4. Hoạt động 4: Vận dụng (8p) — Thảo luận tìm kiếm trong danh bạ 1000 số -> gợi mở bài Tìm kiếm nhị phân.

2. RUBRIC ĐÁNH GIÁ BÀI TẬP LUYỆN TẬP (10 ĐIỂM):
- Xác định đúng Input/Output: 2đ (Đủ 2đ / Thiếu 1đ)
- Lập đúng bảng từng bước so sánh (trace): 5đ (Chính xác 5đ / Nhầm 1 bước 3đ / Sai nhiều 1đ)
- Kết luận đúng vị trí & số bước so sánh: 3đ`
    },
    {
      id: "c2nv_5512_tin8_loc_sap_xep_excel",
      source: "CV 5512 Phụ lục IV + Phương pháp dạy học tích cực (Tin học 8 - Sắp xếp & lọc)",
      points: 30,
      prompt: "Gắn với nội dung môn Tin học 8 trong Phần I:\n1. Thiết kế Kế hoạch bài dạy (theo Phụ lục IV Công văn 5512) cho bài **Sắp xếp và lọc dữ liệu** (1 tiết thực hành phòng máy).\n2. Trình bày phương pháp dạy học tích cực và cách tổ chức hướng dẫn học sinh thực hành hiệu quả trên máy tính.",
      rubric: [
        { label: "I. Mục tiêu: Đủ Kiến thức, Năng lực (NLa sử dụng CNTT, NLc GQVĐ), Phẩm chất", weight: 5, keywords: ["kiến thức", "năng lực", "phẩm chất", "nla"] },
        { label: "II. Thiết bị: Phòng máy tính, file dữ liệu mẫu Excel, máy chiếu, PHT", weight: 3, keywords: ["phòng máy", "excel", "dữ liệu"] },
        { label: "Hoạt động 1 & 2: Khởi động + Hình thành kiến thức (đủ 4 bước CV 5512)", weight: 10, keywords: ["chuyển giao", "thực hiện", "báo cáo", "kết luận"] },
        { label: "Hoạt động 3 & 4: Thực hành trên tệp bảng tính + Vận dụng thực tế", weight: 7, keywords: ["luyện tập", "thực hành", "vận dụng", "sản phẩm"] },
        { label: "Nêu rõ phương pháp dạy học tích cực (hợp tác, trực quan làm mẫu, phân hóa nhiệm vụ)", weight: 5, keywords: ["phương pháp", "trực quan", "phân hóa", "hợp tác"] }
      ],
      sampleAnswer: `1. KẾ HOẠCH BÀI DẠY: SẮP XẾP VÀ LỌC DỮ LIỆU (TIN HỌC 8 - 1 TIẾT)
I. MỤC TIÊU: Thực hiện được Sort (1/nhiều tiêu chí) và Filter theo điều kiện; Năng lực NLa, NLc; Phẩm chất cẩn thận, trung thực.
II. THIẾT BỊ: Phòng máy, tệp mẫu DanhSachHocSinh.xlsx, máy chiếu, PHT.
III. TIẾN TRÌNH DẠY HỌC:
1. HĐ 1 Khởi động (5p): Tình huống lọc nhanh HS giỏi từ bảng điểm 500 dòng -> 4 bước.
2. HĐ 2 Hình thành kiến thức (15p): GV thị phạm nhanh trên máy chiếu -> HS ghi quy trình -> 4 bước CV 5512.
3. HĐ 3 Luyện tập phòng máy (18p): HS thực hành trên tệp mẫu (Sort ĐTB giảm dần, Filter Tin >= 8.0) -> Sản phẩm tệp Excel.
4. HĐ 4 Vận dụng (7p): Thu thập & lọc thống kê dữ liệu nhỏ của tổ/lớp.

2. PHƯƠNG PHÁP DẠY HỌC HIỆU QUẢ:
- Trực quan làm mẫu ngắn gọn (3–5 phút), ưu tiên thời gian HS tự thao tác.
- Dạy học hợp tác theo cặp/nhóm tại máy + Phân hóa bài tập (Cơ bản & Mở rộng).`
    },
    {
      id: "c2nv_5512_tin9_lap_trinh",
      source: "CV 5512 Phụ lục IV + Hướng dẫn HS giải bài toán (Tin học 9 - Lập trình)",
      points: 30,
      prompt: "Gắn với nội dung môn Tin học 9 trong Phần I:\n1. Thiết kế Kế hoạch bài dạy (theo Phụ lục IV Công văn 5512) cho bài **Thực hành lập chương trình máy tính** (hoặc **Bài toán tin học**) — thời lượng 1 tiết.\n2. Trình bày cách hướng dẫn học sinh sửa 3 lỗi phổ biến khi mới học lập trình Python/C++ (lỗi cú pháp, lỗi kiểu dữ liệu khi nhập input, lỗi logic vòng lặp).",
      rubric: [
        { label: "I. Mục tiêu: Đủ Kiến thức, Năng lực (NLc giải quyết vấn đề tin học), Phẩm chất", weight: 5, keywords: ["kiến thức", "năng lực", "phẩm chất", "nlc"] },
        { label: "II. Thiết bị: Phòng máy cài Python/C++, bộ test mẫu, PHT", weight: 3, keywords: ["phòng máy", "python", "phiếu học tập"] },
        { label: "Hoạt động 1 & 2: Khởi động + Hình thành/phân tích bài toán (đủ 4 bước CV 5512)", weight: 9, keywords: ["chuyển giao", "thực hiện", "báo cáo", "kết luận"] },
        { label: "Hoạt động 3 & 4: Thực hành viết & chạy test chương trình + Vận dụng", weight: 7, keywords: ["luyện tập", "vận dụng", "test", "sản phẩm"] },
        { label: "Hướng dẫn rõ cách phát hiện & sửa 3 lỗi (cú pháp, kiểu dữ liệu, logic vòng lặp)", weight: 6, keywords: ["cú pháp", "kiểu dữ liệu", "logic", "vòng lặp", "lỗi"] }
      ],
      sampleAnswer: `1. KẾ HOẠCH BÀI DẠY: THỰC HÀNH LẬP CHƯƠNG TRÌNH MÁY TÍNH (TIN HỌC 9 - 1 TIẾT)
I. MỤC TIÊU: Viết và chạy thử được chương trình Python/C++ giải bài toán đơn giản; phát hiện và sửa được lỗi; NLc, Tự chủ, Hợp tác.
II. THIẾT BỊ: Phòng máy cài Thonny/IDLE/Dev-C++, máy chiếu, PHT ghi sẵn bộ test.
III. TIẾN TRÌNH:
- HĐ 1 Khởi động (5p): Cho sẵn 1 đoạn code bị lỗi cú pháp, HS tìm lỗi để khởi động -> 4 bước.
- HĐ 2 Phân tích bài toán (12p): Nhóm HS xác định Input/Output và thuật toán trên PHT -> 4 bước CV 5512.
- HĐ 3 Thực hành trên máy (20p): HS gõ code, chạy thử với 3 bộ test (thường, biên, đặc biệt) -> 4 bước.
- HĐ 4 Vận dụng (8p): Cải tiến chương trình giải bài toán mở rộng tại nhà.

2. HƯỚNG DẪN HS SỬA 3 LỖI PHỔ BIẾN:
- Lỗi cú pháp (thiếu dấu :, sai thụt lề): Hướng dẫn đọc số dòng báo lỗi (Line X) và kiểm tra cặp ngoặc/thụt đầu dòng.
- Lỗi kiểu dữ liệu (input() trả về chuỗi str): Nhắc HS dùng int()/float() trước khi tính toán.
- Lỗi logic vòng lặp (sai điều kiện dừng/lặp vô hạn): Dùng lệnh print() in biến đếm trong vòng lặp hoặc chạy tay (trace table) trên dữ liệu nhỏ.`
    },
    {
      id: "c2nv_kiem_tra_danh_gia_tt22",
      source: "Xây dựng công cụ kiểm tra, đánh giá theo định hướng phát triển năng lực (Tin 6–8)",
      points: 30,
      prompt: "Anh/chị hãy thực hiện các yêu cầu nghiệp vụ sau (gắn với Tin học 7 & Tin học 8 ở Phần I):\n1. Xây dựng 01 đề kiểm tra thực hành 45 phút (gồm Ma trận/cấu trúc đề, 02 bài tập thực hành Bảng tính Excel Tin học 8, và Hướng dẫn chấm chi tiết thang điểm 10).\n2. Phân tích ưu điểm của việc đánh giá học sinh qua sản phẩm thực hành số so với chỉ kiểm tra lý thuyết trên giấy (theo tinh thần Thông tư 22/2021/TT-BGDĐT).",
      rubric: [
        { label: "Xây dựng được cấu trúc/ma trận đề bám sát 4 mức độ (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao)", weight: 6, keywords: ["ma trận", "nhận biết", "thông hiểu", "vận dụng"] },
        { label: "Thiết kế được 2 bài tập thực hành bảng tính Excel rõ ràng (tính toán hàm + sắp xếp/lọc/biểu đồ)", weight: 8, keywords: ["excel", "hàm", "sắp xếp", "lọc", "biểu đồ"] },
        { label: "Có Hướng dẫn chấm & biểu điểm chi tiết cộng đủ 10 điểm", weight: 8, keywords: ["hướng dẫn chấm", "điểm", "10"] },
        { label: "Phân tích đúng ưu điểm đánh giá qua sản phẩm thực hành (đo lường năng lực thật NLa/NLc, công bằng, giảm học vẹt)", weight: 8, keywords: ["sản phẩm", "năng lực", "thực hành", "22/2021"] }
      ],
      sampleAnswer: `1. ĐỀ KIỂM TRA THỰC HÀNH TIN HỌC 8 (45 PHÚT - 10 ĐIỂM)
- Cấu trúc: Nhận biết & Thông hiểu (4đ), Vận dụng (4đ), Vận dụng cao (2đ).
- Bài 1 (6đ): Nhập bảng doanh thu bán hàng 10 mặt hàng; dùng địa chỉ tuyệt đối tính Thuế VAT (10%), tính Thành tiền, dùng SUM/AVERAGE thống kê.
- Bài 2 (4đ): Sắp xếp Thành tiền giảm dần (1.5đ), Lọc mặt hàng có Thành tiền >= 1.000.000 (1.5đ), Vẽ biểu đồ Cột so sánh doanh thu (1đ).
- Hướng dẫn chấm: Chia nhỏ từng ý 0.5đ – 1.0đ; chỉ chấm điểm công thức đúng (không chấm điểm nếu HS gõ số thủ công).

2. ƯU ĐIỂM ĐÁNH GIÁ QUA SẢN PHẨM SỐ (THEO TT 22/2021):
- Đánh giá đúng năng lực thực hành CNTT (NLa, NLc) thay vì học thuộc lòng nút lệnh trên giấy.
- Tăng tính khách quan, minh bạch khi chấm kèm Rubric công khai trước khi làm bài.`
    }
  ],

  // ==================== CÂU III: XỬ LÝ TÌNH HUỐNG SƯ PHẠM (20 ĐIỂM) ====================
  cau3_tinh_huong: [
    {
      id: "c3_th_choi_game_phong_may",
      source: "Tình huống phòng máy (Quản lý lớp học Tin học THCS)",
      points: 20,
      prompt: "Trong giờ thực hành Tin học tại phòng máy, khi giáo viên đang hướng dẫn cả lớp bài tập lập trình, phát hiện một nhóm 2 học sinh lén mở trình duyệt chơi game trực tuyến và gây mất trật tự nhỏ. Là giáo viên bộ môn, anh/chị xử lý tình huống này như thế nào?",
      rubric: [
        { label: "Nguyên tắc: bình tĩnh, tôn trọng HS, không quát mắng/làm mất mặt trước lớp, không ngắt quãng tiết dạy", weight: 4, keywords: ["bình tĩnh", "tôn trọng", "không quát", "nhẹ nhàng"] },
        { label: "Xử lý tại chỗ: đến gần nhắc riêng, yêu cầu đóng game/khóa màn hình, giao nhiệm vụ kéo HS quay lại bài", weight: 6, keywords: ["đến gần", "đóng", "màn hình", "bài tập", "tại chỗ"] },
        { label: "Tìm nguyên nhân & giải pháp lâu dài: trao đổi riêng cuối giờ, nhắc nội quy phòng máy, chặn web game", weight: 6, keywords: ["cuối giờ", "nguyên nhân", "nội quy", "phòng máy", "quản lý"] },
        { label: "Phối hợp GVCN/phụ huynh nếu tái diễn & rút ra bài học sư phạm", weight: 4, keywords: ["gvcn", "chủ nhiệm", "phụ huynh", "bài học"] }
      ],
      sampleAnswer: `1. Nhận định & Nguyên tắc: Bình tĩnh, tôn trọng nhân phẩm HS, không làm gián đoạn tiến độ chung.
2. Xử lý tức thời: Di chuyển xuống chỗ ngồi nhắc riêng, yêu cầu đóng tab game (hoặc khóa màn hình qua Netop/Veyon), hướng dẫn lại bước đang làm và hẹn kiểm tra sau 3 phút.
3. Giải quyết lâu dài: Cuối giờ trao đổi riêng tìm nguyên nhân (bài dễ quá hay khó quá?); chặn web game phòng Lab; phân hóa bài tập; phối hợp GVCN nếu tái phạm.
4. Bài học: Bao quát phòng máy và kiểm tra sản phẩm theo từng chặng ngắn.`
    },
    {
      id: "c3_th_mat_mang_hong_may",
      source: "Tình huống sự cố kỹ thuật (Vùng cao / cơ sở vật chất hạn chế)",
      points: 20,
      prompt: "Khi đang chuẩn bị bước vào phần thực hành trọng tâm của tiết Tin học 8 (sử dụng trình biên dịch trực tuyến hoặc phòng máy), bất ngờ mất kết nối Internet toàn trường và 1/3 số máy tính trong phòng không khởi động được. Trong bối cảnh trường vùng khó khăn, anh/chị xử lý thế nào để tiết học vẫn đạt mục tiêu?",
      rubric: [
        { label: "Trấn an HS, giữ ổn định lớp học, đánh giá nhanh tình trạng máy móc", weight: 3, keywords: ["bình tĩnh", "ổn định", "kiểm tra"] },
        { label: "Ghép nhóm hợp tác trên các máy còn chạy & chuyển sang phần mềm offline (IDLE/Thonny/Dev-C++/Excel)", weight: 7, keywords: ["ghép nhóm", "offline", "phần mềm", "chia sẻ"] },
        { label: "Phương án dự phòng nếu mất điện: viết thuật toán/code trên giấy, bảng phụ, chạy tay (trace table)", weight: 6, keywords: ["giấy", "bảng", "chạy tay", "thảo luận nhóm"] },
        { label: "Báo cáo thiết bị/BGH sau tiết học & chuẩn bị sẵn phương án B", weight: 4, keywords: ["báo cáo", "thiết bị", "dự phòng", "bài học"] }
      ],
      sampleAnswer: `1. Nhận định & Nguyên tắc: Sự cố khách quan, cần linh hoạt giữ vững mục tiêu bài học.
2. Xử lý tức thời: Trấn an HS; ghép nhóm 2-3 em/máy với các máy chạy tốt và phân công vai trò; chuyển ngay sang phần mềm offline cài sẵn (IDLE, Thonny, Excel...). Nếu mất điện toàn bộ, chuyển sang thảo luận nhóm viết thuật toán/code trên giấy và chạy tay.
3. Sau giờ học: Báo cáo bộ phận thiết bị/BGH bảo trì; luôn chuẩn bị sẵn PHT giấy và bộ cài offline trong USB.`
    },
    {
      id: "c3_th_chenh_lech_trinh_do_vung_cao",
      source: "Tình huống phân hóa học sinh (Trường PTDTBT Đắk Ring / Ba Xa)",
      points: 20,
      prompt: "Tại một lớp 6 ở trường PTDTBT vùng cao, có một số học sinh ở khu vực trung tâm đã quen sử dụng máy tính và làm bài rất nhanh rồi quay sang trêu chọc bạn; trong khi một số học sinh ở thôn bản xa lần đầu tiếp xúc chuột và bàn phím nên rụt rè, không dám chạm vào máy vì sợ làm hỏng. Anh/chị xử lý tình huống này ra sao?",
      rubric: [
        { label: "Thái độ tôn trọng, không phân biệt đối xử, khích lệ tâm lý HS vùng khó khăn", weight: 5, keywords: ["tôn trọng", "khích lệ", "động viên", "tự tin", "không phân biệt"] },
        { label: "Với HS yếu/chưa quen máy: trực tiếp hướng dẫn thao tác cơ bản, trấn an HS", weight: 5, keywords: ["hướng dẫn", "cơ bản", "chuột", "bàn phím", "trấn an"] },
        { label: "Với HS khá/nhanh: nhắc nhở tinh thần đoàn kết + giao bài mở rộng + phân công 'đôi bạn cùng tiến'", weight: 6, keywords: ["phân hóa", "nâng cao", "mở rộng", "đôi bạn", "hỗ trợ"] },
        { label: "Giải pháp lâu dài: phiếu hướng dẫn trực quan có hình ảnh, mở phòng máy ngoài giờ cho HS bán trú", weight: 4, keywords: ["trực quan", "ngoài giờ", "phân hóa", "lâu dài"] }
      ],
      sampleAnswer: `1. Nhận định & Nguyên tắc: Chênh lệch điều kiện tiếp cận CNTT; đảm bảo công bằng, tôn trọng và dạy học phân hóa.
2. Xử lý tức thời: Đến tận nơi trấn an, cầm tay chỉ việc cho HS rụt rè và khen ngợi bước đầu; nhắc nhẹ HS khá về tinh thần đoàn kết, giao thêm bài nâng cao hoặc ghép 'đôi bạn cùng tiến' hỗ trợ bạn.
3. Lâu dài: Thiết kế PHT trực quan có hình ảnh từng bước; chia bài tập 2 mức (Cơ bản & Mở rộng); đề xuất mở phòng máy giờ tự học cho HS bán trú.`
    },
    {
      id: "c3_th_sao_chep_code_ai",
      source: "Tình huống đạo đức số & trung thực học tập (Lớp 8–9)",
      points: 20,
      prompt: "Khi chấm bài thực hành lập trình Python lớp 9, giáo viên phát hiện 2 bài làm giống hệt nhau từng dòng (kể cả tên biến lạ và lỗi chính tả trong ghi chú), thậm chí có em sử dụng công cụ AI để tạo code nhưng không hiểu nội dung khi được hỏi. Anh/chị xử lý tình huống này như thế nào?",
      rubric: [
        { label: "Kiểm tra, xác minh nhẹ nhàng (phỏng vấn nhanh 1-2 câu hỏi về đoạn code để HS tự nhận thức)", weight: 5, keywords: ["kiểm tra", "phỏng vấn", "hỏi", "nhận thức"] },
        { label: "Giữ bình tĩnh, không bêu rếu trước lớp, xử lý điểm số công bằng theo quy chế đánh giá", weight: 5, keywords: ["công bằng", "không bêu", "trung thực", "điểm"] },
        { label: "Giáo dục đạo đức số & định hướng dùng AI đúng cách (AI là công cụ gợi ý/giải thích, không phải công cụ làm thay)", weight: 6, keywords: ["ai", "đạo đức", "định hướng", "tự làm", "hiểu"] },
        { label: "Biện pháp phòng ngừa: đổi mới cách kiểm tra (yêu cầu giải thích miệng, biến thể đề, đánh giá quá trình)", weight: 4, keywords: ["phòng ngừa", "giải thích", "quá trình", "biến thể"] }
      ],
      sampleAnswer: `1. Nhận định & Nguyên tắc: Vi phạm tính trung thực trong học tập; cần xử lý công bằng nhưng mang tính giáo dục, định hướng sử dụng công nghệ có trách nhiệm.
2. Xử lý tức thời: Gọi riêng 2 em (hoặc hỏi ngắn tại chỗ) giải thích ý nghĩa 1-2 dòng lệnh. Khi HS không giải thích được, nhẹ nhàng chỉ ra sự bất hợp lý, yêu cầu các em tự viết lại phiên bản đơn giản theo khả năng để chấm lại (hoặc trừ điểm theo quy định công khai).
3. Giáo dục & Phòng ngừa: Giải thích cho cả lớp cách dùng AI lành mạnh (hỏi gợi ý, tìm lỗi thay vì chép nguyên bài); kết hợp chấm sản phẩm với hỏi vấn đáp ngắn 30 giây và giao đề có tham số biến thể.`
    },
    {
      id: "c3_th_khieu_nai_diem_thuc_hanh",
      source: "Tình huống kiểm tra đánh giá (Minh bạch hóa điểm số)",
      points: 20,
      prompt: "Sau khi trả điểm bài kiểm tra thực hành Tin học 8 (tạo bảng tính Excel), một học sinh tỏ ra bức xúc và cho rằng em làm giống hệt bạn bên cạnh nhưng điểm lại thấp hơn (6.5 so với 9.0). Anh/chị xử lý tình huống này như thế nào?",
      rubric: [
        { label: "Lắng nghe cầu thị, bình tĩnh, tôn trọng quyền được phản hồi của học sinh", weight: 4, keywords: ["lắng nghe", "bình tĩnh", "tôn trọng"] },
        { label: "Mở lại bài lưu của HS và đối chiếu trực tiếp trên bảng tiêu chí chấm (Rubric) công khai", weight: 7, keywords: ["mở bài", "đối chiếu", "rubric", "tiêu chí", "công khai"] },
        { label: "Chỉ rõ nguyên nhân (VD: HS gõ kết quả thủ công thay vì dùng công thức/địa chỉ tuyệt đối, hoặc thiếu nhãn biểu đồ); nếu GV chấm sót thì nhận lỗi và sửa điểm ngay", weight: 6, keywords: ["công thức", "thủ công", "sửa điểm", "minh bạch"] },
        { label: "Rút kinh nghiệm: công bố Rubric trước khi kiểm tra và cho HS tự kiểm tra trước khi nộp", weight: 3, keywords: ["trước khi", "kinh nghiệm", "nộp bài"] }
      ],
      sampleAnswer: `1. Nhận định & Nguyên tắc: HS có quyền thắc mắc điểm số; GV cần cầu thị, khách quan và minh bạch.
2. Xử lý tức thời: Mời em HS đến bàn GV (hoặc cuối tiết) mở lại tệp bài làm đã lưu của em và đối chiếu từng mục với Hướng dẫn chấm (Rubric). Chỉ rõ chỗ khác biệt (VD: nhìn kết quả giống nhau nhưng bạn dùng công thức =SUM()/địa chỉ tuyệt đối, còn em gõ số thủ công). Nếu phát hiện mình chấm nhầm/sót ý, GV thẳng thắn xin lỗi và điều chỉnh điểm ngay.
3. Phòng ngừa: Luôn công bố Rubric chấm điểm trước giờ kiểm tra để HS biết rõ yêu cầu cần đạt.`
    }
  ]
};
