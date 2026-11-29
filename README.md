# EnglishLab cho iPhone

Phiên bản **5.9.5**, dựng từ cùng mã nguồn với bản Mac: có chế độ học tập trung, ba ngăn (đồng bộ với Mac khi đăng nhập), IPA offline và giao diện mới.

Đây là EnglishLab dạng web app. Đưa thư mục này lên GitHub Pages là cài được lên màn hình chính iPhone như một app: có biểu tượng riêng, mở toàn màn hình, dùng được cả khi mất mạng.

## 1. Đưa lên GitHub Pages (làm một lần)

1. Tạo tài khoản miễn phí tại https://github.com/signup.
2. Bấm **New repository**:
   - Repository name: `englishlab`
   - Chọn **Public**
   - Bấm **Create repository**
3. Trong trang repository vừa tạo, bấm **uploading an existing file**, hoặc **Add file → Upload files**.
   - Mở thư mục này trong Finder, chọn **tất cả các file và thư mục bên trong**: `index.html`, `sw.js`, `manifest.webmanifest`, thư mục `icons`, thư mục `data` (bảng phiên âm offline) và `README.md`.
   - Kéo tất cả vào trang GitHub.
   - Bấm **Commit changes**.
   - Mẹo: file `.nojekyll` bị Finder ẩn. Nhấn ⌘⇧. để hiện rồi kéo cả nó. Thiếu file này app vẫn chạy.
4. Vào **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main**, thư mục **/ (root)**
   - Bấm **Save**
5. Đợi 1–2 phút rồi tải lại trang Settings → Pages. Link của app hiện ở đầu trang, có dạng:
   `https://<tên-tài-khoản>.github.io/englishlab/`

## 2. Cài lên iPhone

1. Mở link trên bằng **Safari**. Chrome trên iPhone không thêm app lên màn hình chính được.
2. Bấm nút **Chia sẻ** (ô vuông có mũi tên) → **Thêm vào MH chính** → **Thêm**.
3. Từ giờ, luôn mở EnglishLab bằng biểu tượng trên màn hình chính.

App trên màn hình chính có dữ liệu riêng, tách khỏi Safari. Vì vậy hãy nhập sao lưu và API key **trong app đó**.

## 3. Mang dữ liệu từ Mac sang

**Cách nhanh (từ bản 11): đăng nhập tài khoản.**

1. Trên Mac, mở EnglishLab → **Cài đặt → Tài khoản và sao lưu đám mây** → đăng nhập (hoặc tạo tài khoản).
2. Trên iPhone, mở EnglishLab → **Cài đặt → Tài khoản và sao lưu đám mây** → đăng nhập **cùng email**.
3. Hai máy tự gộp dữ liệu và giữ đồng bộ. API key Gemini chỉ đi kèm nếu bạn bật **"Sao lưu cả Gemini API key"**.

**Cách không cần tài khoản: file sao lưu.**

1. Trên Mac, mở app EnglishLab → **Cài đặt → Xuất toàn bộ để chuyển sang app** → lưu file.
2. Gửi file sang iPhone bằng **AirDrop** và chọn **Lưu vào Tệp**.
3. Trên iPhone, mở EnglishLab → **Nhập file sao lưu**. Đây là thẻ chào mừng, hoặc vào Cài đặt → Nhập sao lưu. Chọn file vừa lưu.

File này chứa cả API key của bạn, nên đừng gửi cho người khác.

## Cập nhật app về sau

Khi có bản mới, vào repository trên GitHub → **Add file → Upload files** → kéo `index.html` và `sw.js` mới vào (thêm thư mục `data` nếu repository chưa có) → **Commit changes**. Lần mở app tiếp theo trên iPhone (khi có mạng) sẽ tự dùng bản mới. Dữ liệu học vẫn giữ nguyên.

## Cần biết

- Mã nguồn app công khai trên GitHub, nhưng API key và dữ liệu học không bao giờ được gửi lên GitHub. Nếu đăng nhập tài khoản, dữ liệu học được sao lưu vào Firebase của bạn, chỉ tài khoản của bạn đọc được.
- Không đăng nhập thì dữ liệu trên iPhone và Mac **không tự đồng bộ**: dùng file sao lưu như mục 3. Nhập lại nhiều lần không bị trùng.
- Nhắc ôn trên iPhone đến qua app **ntfy**, được thiết lập trong app EnglishLab trên Mac.
- Micro: lần đầu luyện nói, iPhone sẽ hỏi quyền. Bấm **Cho phép**. Nếu lỡ từ chối: Cài đặt → Safari → Micrô → **Hỏi**.
