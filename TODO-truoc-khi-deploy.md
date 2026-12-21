# Việc cần làm trước khi đẩy repo & đưa portfolio lên online

Cập nhật ngày 16/12/2026 theo hiện trạng thực tế của `Webdesk to deploy/`.

---

## 1. Ảnh nặng ở Visual Design & POSM (tối ưu tải & Safari/mobile)

Ảnh landing rất dài giải nén tốn nhiều RAM trên điện thoại (Safari trên iPhone giới hạn ~16 triệu điểm ảnh) và tải chậm qua 4G.

**Đã làm:**
- `js/work.js` đã có `loadWithProgress()` (hiện thanh tải % + MB và `decode()` trước khi hiện) và hỗ trợ `parts` (`.work__stack`, `PART_PAD = 32`) để ghép nhiều lát ảnh liền mạch.
- **FSEL** (`assets/work/visual/fsel/`) đã chuyển sang WebP và cắt đôi: `1a.webp` (2400×10534, 1,33 MB) + `1b.webp` (2400×10533, 1,46 MB) — tổng 2,79 MB (giảm từ `1.jpg` 6,9 MB).
- **Fre is 3+** (`assets/work/visual/fre-is-3/`) đã xuất 5 file `.webp` (`1.webp`–`5.webp`, tổng 2,03 MB, có ảnh động).

**Vẫn cần làm (nếu muốn nhẹ và mượt trên điện thoại):**
1. **Đổi sang WebP + cắt lát (~2400 × 2400 px) cho các ảnh JPG dài còn lại:**
   - Visual Design:
     - `first-support/1.jpg` — 2400×12394, **4,15 MB**
     - `kkla/1.jpg` — 2400×12019, **3,71 MB**
     - `vnexpress/1.jpg` — 2400×13803, **2,80 MB**
     - `lumi/1.jpg` — 2400×8833, **2,76 MB**
     - `gom-va-minh/1.jpg` — 2400×9555, **2,64 MB**
     - Các ảnh vừa (`starlink` 0,90 MB, `qcc-mastery-agency` 0,87 MB, `a-b-vietnam` 0,60 MB, `cystack` 0,59 MB, `funwise` 0,52 MB, `menso` 0,42 MB): có thể đổi sang WebP để nhẹ thêm.
   - POSM & Event (`layout: 'landing'`):
     - `chuyen-cu-ha-noi/1.jpg`, `2.jpg`, `3.jpg` — tổng **5,68 MB**
     - `fsel-launching/1.jpg` (**1,90 MB**), `lite-megazine/1.jpg` (**1,73 MB**), `fsa-booklet/1.jpg` (**1,65 MB**)
2. **Hai cỡ theo màn hình (`srcset`):** ~1200px cho điện thoại, 2400px cho máy tính (nếu cần giảm dung lượng di động tối đa).
3. **Thay 3 dự án Visual Design còn dùng `DEMO_LANDING`:** `Koichi Studio`, `Parro.mood`, `Koji Ezy` (hoặc bỏ tạm khỏi danh sách nếu chưa có ảnh thật), rồi xoá `DEMO_LANDING` và thư mục `assets/work/visual/_demo/`.

---

## 2. Nội dung chữ & tài nguyên còn thiếu

- **Photography** (`assets/photos/`): thư mục đang trống; `js/work.js` đang để tạm `shots: 24`. Cần thả ảnh thật (`01.webp`…) và sửa `shots`.
- **Branding (`js/work.js`)**: cả 12 brand đã đủ ảnh `.jpg`, nhưng 8/12 brand còn `desc: ''` (`Percept`, `Asterox`, `Material Band`, `Dingli`, `Broker by Trade (BBT)`, `Alpha Media`, `Parro.mood19`, `PL shopet`). Còn `FSEL`, `FSEL Japan`, `Gốm và mình`, `Khoi` vẫn mang mô tả nháp từ trước.
- **Motion Graphic & 3D**:
  - `FSA Light finding light`: mới có embed Instagram, chưa có clip/ảnh local.
  - `Parro.mood19`: chưa có `meta` / `desc`.
  - `3D animation`: mới có link YouTube, chưa có `media` hiển thị trong lưới.
  - `3D Modeling`: `meta` / `tools` / `desc` vẫn là bản nháp.
- **POSM & Event**: `Apogee profile` chưa có ảnh và `desc` (đang bị ẩn bởi `bare: true`).
- **AI flow**: `8digit tools — Social Studio` đang `shots: 0` (chỉ chạy wireframe, chưa có ảnh chụp màn hình).
- **Workflow (`js/flow.js`)**: 6 đoạn `desc` và `spec` trong `STEPS` vẫn là bản nháp (`DRAFT`).
- **Profile (`js/app.js`)**: nút CTA đang trỏ LinkedIn (`View LinkedIn`); cân nhắc bổ sung link CV (PDF) nếu cần.

---

## 3. Dọn repo & kiểm tra trước khi push / deploy

- **Git working tree (`Webdesk to deploy/`)**: hiện đang có sửa đổi chưa commit (`index.html`, `css/styles.css`, `css/work.css`, `js/app.js`, `js/mini.js`, `js/work.js`) và nhiều file untracked (`assets/desktop/logo-cup*.svg`, `assets/work/freelancer/`, `assets/work/posm/`, 5 thư mục trong `assets/work/visual/`, và `draft/`).
- **Thư mục không dùng để deploy**:
  - `image/` đã nằm trong `.gitignore`.
  - `draft/` (`fsa draft.png`, `lumi draft.png`) **chưa** nằm trong `.gitignore` — nên xoá hoặc thêm vào `.gitignore` trước khi commit/push.
  - `assets/work/branding/_intro/` và `assets/work/visual/_intro/intro.webp` (4,95 MB) không còn được code gọi tới sau khi bỏ intro cover — có thể xoá cho nhẹ repo.
  - `PREVIEW.bat`, `tools/`, `README.md`, `TODO-truoc-khi-deploy.md` chỉ phục vụ cục bộ (có thể giữ trên repo nhưng không cần đưa lên host tĩnh nếu muốn gọn).
- **Responsive & thiết bị thật**: kiểm tra lại trên iPhone Safari + Android Chrome (đặc biệt chế độ ngang trên điện thoại, thẻ `#xpPreview`, shelf Motion/Branding/Visual) và máy cấu hình yếu.
