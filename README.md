# TOEIC Practice

Tác giả: Mlee

Link học trực tuyến: https://mylinh202.github.io/toeic-mlee/

Ứng dụng web tĩnh chạy trực tiếp trên trình duyệt (không cần cài server) để ôn thẻ Flashcards TOEIC theo từng Part và làm bài thi thử mô phỏng chuẩn 120 phút.

## Chức năng chính

- Thanh chọn Part 1 đến Part 7 đặt ở cột dọc bên trái trên máy tính (tự thu gọn thành dải ngang trên điện thoại), hiển thị tiến độ đã nhớ từng Part và tổng đề `X/200`.
- Hỗ trợ chuyển đổi giữa học trộn ngẫu nhiên và học tuần tự theo thứ tự câu, tự động lưu vị trí đang học và cho phép sao lưu / khôi phục tiến trình qua file `.json`.
- Nút dịch cụm từ (biểu tượng chữ A góc trên phải, phím tắt `G`) áp dụng cho toàn bộ 7 Part khi học: ưu tiên ghép dịch theo cụm từ khó và từ khóa TOEIC bằng dòng nghĩa nhỏ không in đậm ngay dưới chữ tiếng Anh, không dịch tràn lan cả câu.
- Giọng đọc tiếng Anh tự nhiên (tự chọn giọng Neural trên Edge/Chrome/Safari), tự phát audio khi chuyển thẻ/chuyển đoạn, tự đọc đáp án khi lật thẻ và chạy highlight vàng khớp từng chữ theo giọng đọc.
- Hỗ trợ nạp thêm bộ đề `.json` mới qua nút Nạp JSON hoặc kéo thả vào trình duyệt.
- Chế độ thi thử TOEIC 120 phút (200 câu trộn 50/50 từ Test 1 và Test 2, giữ nguyên cụm hội thoại và đoạn văn):
  - Chặng 1 (45 phút Listening): khóa phần Reading, khóa nút Trước và phiếu OMR (không cho quay lại câu cũ), cho phép bấm Tiếp để sang câu kế nhanh hơn và tự trừ đúng số giây băng còn lại vào đồng hồ đếm ngược.
  - Chặng 2 (75 phút Reading): khóa vĩnh viễn Listening, chia đôi màn hình đoạn văn và câu hỏi, có gắn cờ kiểm tra lại.
  - Chấm điểm quy đổi thang 990, xem lại câu sai kèm gợi ý Skill và lưu lịch sử thi.

## Mô tả chi tiết từng Part khi học

| Part | Kỹ năng | Số câu / đề | Cách học trên ứng dụng |
| :--- | :--- | :--- | :--- |
| Part 1 | Mô tả tranh | 6 câu | Hiện ảnh đề gốc cùng nút `Nghe (S)` và 4 nút `(A)-(D)`. Mặc định ẩn chữ để luyện tai nghe phản xạ, bấm phím `T` để mở chữ khi cần. Chọn đúng hoặc lật thẻ sẽ tự đọc đáp án kèm nghĩa và Skill. |
| Part 2 | Hỏi - Đáp | 25 câu | Luyện nghe câu hỏi và 3 phương án `(A)-(C)`, mặc định ẩn chữ và có thể bật chữ nhanh bằng phím `T`. Chuyển thẻ tự động phát câu tiếp theo, lật mặt sau tự đọc đáp án và chạy highlight theo từng từ. |
| Part 3 | Hội thoại ngắn | 39 câu (13 đoạn x 3) | Học theo cụm 3 câu trên trọn 1 màn hình không cần cuộn trang, kèm thanh phát audio phía trên (có ảnh biểu đồ cho các cụm có hình). Có nút `Đoạn văn` (phím `T`) để bật/tắt lời thoại mà không ngắt tiếng, chữ tự chạy highlight khớp từng lượt nói và chuyển sang tô viền thẻ câu hỏi khi đọc câu hỏi. |
| Part 4 | Bài nói ngắn | 30 câu (10 đoạn x 3) | Bố cục 1 màn hình gọn giống Part 3, nghe trọn bài nói kèm ảnh biểu đồ (nếu có), bật/tắt `Đoạn văn` chạy highlight theo thời gian thực và bật dịch cụm từ khó ngay trên cả đoạn văn lẫn 4 phương án trả lời. |
| Part 5 | Hoàn thành câu | 30 câu | Ôn dạng thẻ Flashcard ngắn gọn để luyện ngữ pháp và từ vựng nhanh. Bấm chọn đáp án đúng sẽ tự lật sang mặt sau, đọc phát âm đáp án và hiển thị nghĩa tiếng Việt cùng mẹo nhận diện Skill. |
| Part 6 | Hoàn thành đoạn văn | 16 câu (4 đoạn x 4) | Giao diện 2 cột: ảnh đoạn văn gốc bên trái, 4 câu hỏi điền chỗ trống bên phải để đọc liền mạch câu trước và câu sau. Chọn đáp án chấm điểm ngay và mở gợi ý Skill bên dưới từng câu. |
| Part 7 | Đọc hiểu | 54 câu (15 cụm đoạn) | Giao diện 2 cột cho cả đoạn đơn, đoạn kép và đoạn ba: cột trái cuộn đọc các trang bài viết, cột phải trả lời bộ 2 đến 5 câu hỏi đi kèm, hỗ trợ bật dịch cụm từ trên câu hỏi và đáp án để ôn từ vựng. |

## Giao diện ứng dụng

### Part 1 - Luyện nghe mô tả tranh (ẩn chữ, phát audio)
![Part 1 luyện nghe mô tả tranh](gt/01-part1-nghe-tranh.png)

### Part 2 - Mặt sau thẻ học (đáp án, tự phát âm và Skill nhận diện)
![Part 2 mặt sau thẻ học](gt/02-part2-mat-sau-skill.png)

### Part 3 và Part 4 - Cụm 3 câu trên 1 màn hình, đoạn văn chạy chữ và dịch cụm
![Part 3 và Part 4 học theo cụm](gt/03-part3-part4-nghe-cum.png)

### Part 5 - Thẻ ngữ pháp và từ vựng kèm dịch cụm từ khó
![Part 5 thẻ ngữ pháp](gt/04-part5-ngu-phap.png)

### Part 6 và Part 7 - Ôn đọc 2 cột theo từng cụm đoạn văn
![Part 6 và Part 7 ôn đọc 2 cột](gt/05-part6-part7-doc-2cot.png)

### Phòng chờ thi thử chuẩn 120 phút
![Phòng chờ thi thử](gt/06-phong-thi-cho.png)

### Phòng thi Listening 45 phút (khóa quay lại, nút Tiếp trừ thời gian băng còn lại)
![Phòng thi Listening](gt/07-thi-thu-listening.png)

### Chấm điểm thang 990 và xem lại câu sai kèm Skill
![Kết quả thi 990](gt/08-ket-qua-990.png)

## Cấu trúc thư mục

```text
toeic-mlee/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   ├── test1.json
│   ├── test2.json
│   ├── builtin_decks.js
│   └── vocab_gloss.js
├── gt/
│   ├── 01-part1-nghe-tranh.png
│   ├── 02-part2-mat-sau-skill.png
│   ├── 03-part3-part4-nghe-cum.png
│   ├── 04-part5-ngu-phap.png
│   ├── 05-part6-part7-doc-2cot.png
│   ├── 06-phong-thi-cho.png
│   ├── 07-thi-thu-listening.png
│   └── 08-ket-qua-990.png
└── assets/
    ├── icons/
    │   ├── icon.svg
    │   ├── icon-192.png
    │   └── icon-512.png
    ├── audio/
    │   ├── test1.mp3
    │   └── test2.mp3
    └── images/
        ├── part1/
        └── exam/
```

## Hướng dẫn vào link và cài trên điện thoại

### 1. Học trực tiếp trên web
- Mở đường dẫn: https://mylinh202.github.io/toeic-mlee/
- Hoặc tải thư mục dự án về máy tính và mở trực tiếp file `index.html` bằng Chrome hoặc Edge.

### 2. Cài thành app trên điện thoại
Lưu ý: copy link và mở bằng trình duyệt gốc (**Safari** trên iPhone hoặc **Chrome** trên Android), không mở qua trình duyệt tích hợp trong Zalo hoặc Messenger.

Trên iPhone (Safari):
1. Mở https://mylinh202.github.io/toeic-mlee/ bằng Safari.
2. Bấm nút **Chia sẻ** (biểu tượng ô vuông có mũi tên hướng lên ở cạnh dưới).
3. Chọn **Thêm vào MH chính** (Add to Home Screen).
4. Bấm **Thêm** (Add) ở góc trên phải để đưa biểu tượng **TOEIC Mlee** ra màn hình chính.

Trên Android (Google Chrome):
1. Mở https://mylinh202.github.io/toeic-mlee/ bằng Chrome.
2. Bấm biểu tượng cài ứng dụng ở góc trên phải giao diện web (hoặc bấm menu 3 chấm của Chrome -> **Thêm vào màn hình chính**).
3. Chọn **Cài đặt** (Install) để thêm biểu tượng **TOEIC Mlee** ra màn hình chính.

### 3. Mẹo dùng và phím tắt
- Đồng bộ tiến trình giữa máy tính và điện thoại: bấm biểu tượng đĩa mềm ở góc trên phải -> **Sao lưu tiến trình (.json)** rồi gửi sang thiết bị kia chọn **Khôi phục tiến trình**.
- Trên iPhone khi luyện nghe, nhớ gạt nút âm lượng bên hông máy sang chế độ có chuông.
- Phím tắt trên máy tính (chế độ Học thẻ):
  - `Space`: lật thẻ (tự động đọc đáp án khi lật mặt sau)
  - `S`: phát / tạm dừng audio hoặc đọc lại đáp án
  - `G`: bật/tắt dịch cụm từ khó bên dưới chữ
  - `T`: hiện/ẩn chữ ở Part 1-2 hoặc bật/tắt Đoạn văn ở Part 3-4
  - `H`: bật/tắt gợi ý Skill
  - `1` hoặc mũi tên trái: chưa nhớ (đẩy về cuối Part)
  - `2` hoặc mũi tên phải: đã nhớ
  - `F`: gắn sao

Mlee
