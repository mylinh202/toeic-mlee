# TOEIC Practice

Tác giả: Mlee

Link học trực tuyến: https://mylinh202.github.io/toeic-mlee/

Ứng dụng web chạy trực tiếp trên trình duyệt (không cần cài server) để ôn thẻ Flashcards TOEIC theo từng Part và làm bài thi thử mô phỏng chuẩn 120 phút.

## Chức năng chính

- Học thẻ theo từng Part (Part 1 đến Part 7), hỗ trợ bật/tắt giữa trộn ngẫu nhiên trong từng Part và học tuần tự theo thứ tự câu.
- Part 1 và Part 2 mặc định ẩn chữ để luyện nghe bằng băng MP3 gốc, có nút bật/tắt chữ nhanh (phím `T`) khi cần ôn từ khóa.
- Part 3 và Part 4 ôn theo cụm 3 câu chung 1 thanh phát băng MP3 gốc (kèm ảnh biểu đồ cho các câu có hình), chọn đáp án chấm tức thì không ngắt băng.
- Part 6 và Part 7 ôn theo giao diện 2 cột (đoạn văn gốc bên trái, bộ câu hỏi bên phải), trộn theo từng cụm đoạn văn, chọn đáp án chấm tức thì kèm Skill nhận diện.
- Tự động lưu tiến trình học, vị trí thẻ đang xem và hỗ trợ sao lưu / khôi phục ra file `.json`.
- Hỗ trợ nạp thêm bộ đề `.json` mới qua nút Nạp JSON hoặc kéo thả vào trình duyệt.
- Chế độ thi thử TOEIC 120 phút (200 câu trộn từ Test 1 và Test 2, giữ nguyên cụm đoạn văn và hội thoại):
  - Chặng 1: 45 phút Listening (Part 1 đến Part 4), khóa phần Reading và khóa chuyển câu theo băng nghe gốc.
  - Chặng 2: 75 phút Reading (Part 5 đến Part 7), chia đôi màn hình đoạn văn và câu hỏi, khóa phần Listening.
  - Tự lưu bài đang làm dở, chấm điểm quy đổi thang 990, xem lại câu sai kèm gợi ý Skill và lưu lịch sử thi.

## Giao diện ứng dụng

### Học thẻ luyện nghe Part 1-2 (ẩn chữ, phát băng MP3 gốc)
![Học thẻ luyện nghe](gt/01-flashcard-nghe.png)

### Mặt sau thẻ học (đáp án, nghĩa và Skill nhận diện)
![Mặt sau thẻ học](gt/02-flashcard-skill.png)

### Ôn đọc 2 cột theo từng đoạn văn (Part 6 và Part 7)
![Ôn đọc Part 6](gt/03-on-doc-part6.png)

### Phòng thi thử chuẩn 120 phút
![Phòng thi thử](gt/04-phong-thi-cho.png)

### Màn hình làm bài Reading 75 phút (chia đôi đoạn văn và phiếu OMR)
![Làm bài Reading](gt/05-thi-thu-reading.png)

### Chấm điểm thang 990 và xem lại câu sai kèm Skill
![Kết quả thi 990](gt/06-ket-qua-990.png)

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
│   └── builtin_decks.js
├── gt/
│   ├── 01-flashcard-nghe.png
│   ├── 02-flashcard-skill.png
│   ├── 03-on-doc-part6.png
│   ├── 04-phong-thi-cho.png
│   ├── 05-thi-thu-reading.png
│   └── 06-ket-qua-990.png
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
- `Space`: lật thẻ
- `H`: bật/tắt gợi ý Skill
- `T`: hiện/ẩn chữ câu nghe Part 1-2
- `S`: phát băng gốc / đọc đáp án
- `1` hoặc mũi tên trái: chưa nhớ (đẩy về cuối Part)
- `2` hoặc mũi tên phải: đã nhớ
- `F`: gắn sao

Mlee
