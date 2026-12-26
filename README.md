# Binean — Landing page

Repository `benova` chứa trang công khai của **Binean** và hai dự án của Binean: ORDO và LUNA, xây trên
mô hình kiến trúc **NOVA** (bốn nhóm Nexus, Orbit, Vista và AIRA). Trang hoàn toàn tĩnh, không framework
phía trình duyệt, triển khai trên GitHub Pages tại [binean.com](https://binean.com).

Tài liệu nội bộ được lưu riêng ngoài repository công khai.

**Kiến trúc:** `content/vi.mjs` + `content/en.mjs` + `content/shared.mjs` →
`scripts/build.mjs` (generator) → HTML tĩnh đã commit + `assets/`.

Mỗi ngôn ngữ có ba trang: trang chủ `/`, `/ordo/` và `/luna/`, cùng `404.html` và `sitemap.xml`. Trang có
hai ngôn ngữ: tiếng Việt ở gốc, tiếng Anh ở `/en/`. Nút VI/EN nằm trên header. Trang NOVA (`/nova/`) đang
ẩn từ 2026-12-26 qua `hiddenRoutes`; nội dung vẫn còn trong source (xem [Ẩn hoặc đăng lại một
trang](#ẩn-hoặc-đăng-lại-một-trang)). Các trang cũ `/nexus/`, `/orbit/` và `/insurance/` đã bỏ; nội dung
của chúng đã chuyển vào trang NOVA và trang LUNA.

HTML được sinh sẵn lúc build chứ không dựng ở trình duyệt, nên crawler đọc được toàn bộ
nội dung, trang tải nhanh và vẫn hiển thị đầy đủ khi tắt JavaScript.

---

## Chạy local

Không bắt buộc — GitHub tự build khi bạn push. Chỉ cần khi muốn xem trước ở máy.
Yêu cầu Node.js ≥ 18, không có dependency nào cần cài.

```bash
npm run dev          # http://localhost:4173, tự build lại mỗi lần tải trang
```

Chỉ build mà không chạy server:

```bash
npm run build        # quét publish safety, kiểm song ngữ rồi sinh các trang và sitemap.xml
npm run check        # chỉ kiểm cấu trúc hai ngôn ngữ và liên kết trong nội dung
npm run test:site    # build rồi kiểm các trang, liên kết và gói deploy thực tế
npm run hooks        # bật hook chặn commit/push (một lần mỗi bản clone)
npm run check:safety # quét từ ngữ không được công khai trong file đang track
npm run fonts        # tải lại font tự host — chỉ chạy khi đổi font, cần mạng
npm run social       # tạo lại hai ảnh chia sẻ; cần Chrome cục bộ
```

Không có Node cũng xem được trang đã build:

```bash
python3 -m http.server 4173     # rồi mở http://localhost:4173
```

---

## Cập nhật nội dung

### Mô hình nội dung

`content/vi.mjs` và `content/en.mjs` giữ toàn bộ chữ của ba trang đang đăng và trang NOVA đang ẩn. Mỗi
trang gồm khối `seo` và một danh sách `blocks`. `scripts/build.mjs` dựng từng khối theo `type`:

| `type` | Khối được dựng |
| --- | --- |
| `hero` | Đầu trang: tiêu đề, đoạn dẫn, nút và một hình (`orbit`, `layers`, `bridge` hoặc `shot`) |
| `features` | Lưới thẻ có icon hoặc nhãn nhóm |
| `products` | Các sản phẩm trên trang chính: lời giới thiệu, ba ý chính và một hình cho mỗi sản phẩm |
| `stack` | Sơ đồ thành phần của một dự án: giao diện, backend, nền tảng và AIRA, có thể kèm trạng thái |
| `rows` | Các bước đánh số, mỗi bước một mảnh giao diện phóng to (`crop`) và nhãn loại thành viên làm bước đó (`by`) |
| `board` | Bảng hiện trạng ba cột: đã chạy, đang làm, chưa có |
| `split` | Các cột trên nền tối, ví dụ ba loại thành viên của một đội |
| `status` | Bảng hiện trạng từng phần |
| `family` | Một mục chi tiết cho một nhóm: các điểm chính, trạng thái, có thể kèm ảnh |
| `steps` | Danh sách bước có đánh số |
| `apps` | Thẻ ứng dụng kèm liên kết |
| `faq` | Câu hỏi thường gặp, mở/đóng bằng `<details>` |
| `statement` | Một ý được nêu riêng trên nền tối, có thể kèm liên kết đọc thêm |
| `cta` | Khối liên hệ, mở email soạn sẵn |

Liên kết viết bằng `to`: tên trang (`ordo`), trang kèm mục (`home#status`) hoặc mục trong trang hiện
tại (`#contact`). Menu và footer nằm trong `nav` và `footer` của từng ngôn ngữ; footer có một cột ORDO
và một cột LUNA.

Những gì không đổi theo ngôn ngữ nằm trong **`content/shared.mjs`**: tên, URL, email, ngày rà soát
(`site.updated`, dùng cho sitemap), đường dẫn các trang đang đăng (`routes`) và trang đang ẩn
(`hiddenRoutes`), bốn nhóm (`families`) và danh sách ảnh sản phẩm (`shots`).

`scripts/check-content.mjs` dừng build khi:

- hai ngôn ngữ lệch cấu trúc: khác tập khoá, độ dài mảng, kiểu dữ liệu hoặc trường kỹ thuật
  (`type`, `id`, `key`, `icon`, `shot`, `kind`, `tone`, `to`);
- một liên kết không có đích, hoặc một ảnh không có trong `shots`;
- một trang đang đăng, `nav` hoặc `footer` liên kết tới trang đang ẩn;
- một trang thiếu khối `#contact`, hoặc trang NOVA thiếu mục của một trong bốn nhóm (trang đang ẩn vẫn
  được kiểm);
- `seo.title` hoặc `seo.description` để trống hay quá dài.

Các file `content/eva-*.mjs` và `content/echelon-*.mjs` đang để riêng: không được import, không được
dựng và không được deploy.

### Hình vẽ và ảnh sản phẩm

`scripts/figures.mjs` giữ dấu thương hiệu và bộ icon (SVG inline), cùng hệ mặt trời quay ở hero trang
chủ. Hệ mặt trời dựng bằng CSS 3D: mặt trời Binean ở giữa, mỗi nhóm của NOVA là một hành tinh có mặt
phẳng quỹ đạo riêng; màu và vành của từng hành tinh nằm ở `planet` trong `content/shared.mjs`. Khi
người xem bật giảm chuyển động, các hành tinh đứng yên ở góc cố định. Hai hình `layers` và `bridge`
được dựng bằng HTML trong `scripts/build.mjs`; hình `shot` là một ảnh bản thiết kế. File của dấu
thương hiệu là `assets/images/binean.svg`; `apple-touch-icon.png` và `binean-512.png` là bản raster
của nó.

Ảnh trong `assets/images/product/*.webp` là bản thiết kế với dữ liệu mẫu, chưa phải sản phẩm đã phát
hành. Ảnh được xuất bằng tay từ nguồn thiết kế lưu ngoài repository, ở bề rộng 2160 và 1080 điểm ảnh,
cộng một ảnh cho điện thoại. Ảnh nào cũng được hiển thị kèm nhãn “Bản thiết kế”. Muốn thay ảnh thì
xuất file mới với đúng tên cũ. Nếu tỉ lệ khung đổi, sửa `width`/`height` trong `shots`.

Các file `crop-*.webp` là mảnh cắt từ cùng những bản thiết kế đó, phóng to để đọc được chữ, ở bề rộng
1600 và 800 điểm ảnh; cỡ gốc của từng mảnh nằm ở `crops` trong `content/shared.mjs`.

### Ảnh chia sẻ

`npm run social` tạo `assets/images/og-binean-vi.png` và `og-binean-en.png` bằng Chrome headless và
font cục bộ. Đặt `CHROME_BIN` nếu cần chọn executable Chrome. Chạy lại sau khi đổi tiêu đề hero, dòng
`seo.social` của trang chủ, bảng màu, dấu thương hiệu hoặc hệ mặt trời của hero. Lệnh này không tham gia
build/deploy thông thường.

### Chặn commit/push chứa nội dung không được công khai

Repository public nên mọi file được track — không chỉ trang deploy — đều có thể bị đọc. Bật hook
một lần cho mỗi bản clone:

```bash
npm run hooks
```

Lệnh này đặt `core.hooksPath=.githooks`. Ba hook:

- `pre-commit` — chỉ quét **dòng được thêm** trong diff đang staged, chặn cả cụm mô tả
  legacy/stand-in. Không quét lại toàn repo hay toàn file.
- `commit-msg` — quét commit message, chặn cả cụm mô tả legacy/stand-in.
- `pre-push` — chỉ quét commit message và dòng thêm của các commit sắp push, chặn cả cụm
  mô tả legacy/stand-in.

Skill `publish-safety` (`.agents/skills/publish-safety/SKILL.md`) hướng dẫn agent chạy đúng quy
trình trước commit/push; hook là chốt bắt buộc, không phụ thuộc việc agent có nhớ hay không.

Chạy tay khi cần:

```bash
git diff --cached --stat                              # xem diff trước
node scripts/check-public-safety.mjs --diff --strict  # chỉ dòng thêm trong index
node scripts/check-public-safety.mjs --range origin/main..HEAD --strict
npm run check:safety          # quét toàn bộ file đang track trong worktree
npm run check:safety:strict   # như trên, chặn cả cụm legacy/stand-in
node scripts/check-public-safety.mjs --history  # toàn bộ lịch sử, chỉ khi cần
```

Thứ tự để giảm tải: `--diff` cho pre-commit → `--pre-push` / `--range` cho push → `--all` hoặc
`--all --history` chỉ khi rà soát toàn bộ/định kỳ.

CI quét range của push/PR bằng `--range`; khi chạy tay `workflow_dispatch` mới quét toàn bộ
`--all --history --strict`. Có vi phạm là dừng deploy. Hook có thể bị bỏ qua bằng `--no-verify`,
nên CI là chốt cuối.

Danh sách mẫu trong script đã mã hoá; không thêm tên thật vào script dưới dạng plaintext. Từ riêng
đặt ở một trong các nơi sau, đều không đưa vào repo:

- `private/forbidden-terms.txt` (đã gitignore);
- biến `BENOVA_SAFETY_EXTRA_TERMS`, phân tách bằng dấu phẩy;
- `private/shared-terms.txt`, danh sách dùng chung nếu có; chọn file khác bằng
  `BENOVA_SAFETY_SHARED_TERMS_FILE`.

### Nguyên tắc nội dung công khai

- **NOVA gồm bốn nhóm:** Nexus là nền tảng, Orbit là backend ứng dụng, Vista là giao diện độc lập,
  AIRA là phần mở rộng AI. Mỗi nhóm một trách nhiệm.
- Hai dự án trên NOVA, mỗi dự án một trang: ORDO là quản lý công việc cho đội ngũ người và AI, LUNA
  là hiện đại hóa hệ thống lõi bảo hiểm. Bản trình diễn của LUNA chạy trên Aster, phần mềm mẫu đi
  kèm. ORDO đang phát triển; trang ORDO chỉ có bản thiết kế và nói rõ điều đó.
- Trang chính giới thiệu Binean và hai sản phẩm; về mô hình NOVA chỉ giữ một đoạn ngắn và hình hệ mặt
  trời quay. Trang NOVA trình bày chi tiết đang ẩn.
- Trang ORDO nói về sản phẩm ở mức chung (kế hoạch chạy được, ba loại thành viên, bằng chứng); quy
  trình giao phần mềm chỉ là một ví dụ ngắn.
- Trang dự án chỉ giới thiệu sản phẩm, không nhắc lại mô hình NOVA. Mục thành phần ở cuối trang liệt
  kê stack của dự án: backend (ORDO hoặc LUNA), Vista, AIRA, SPINE, BASE, ENGINE và AS.
- ORDO có ba loại thành viên: con người, AI và máy. Máy là các bước tự động cho cùng một kết quả mỗi
  lần, rẻ nhất; trang không dùng tên nội bộ cho loại thành viên.
- Mỗi trang kể một mạch thẳng, không nói lại một ý ở nhiều mục. Nội dung dựa trên dữ kiện thật: phần
  nào chưa có thì ghi trong ô "Sẽ bổ sung" (`planned`) thay vì viết như đã có.
- Nói đúng hiện trạng: đang phát triển, có bản trình diễn, chưa có sản phẩm phát hành thương mại.
  Trạng thái từng phần nằm ở mục `#status` của trang chủ; cập nhật tháng ghi trong ghi chú của mục đó.
  Không biến định hướng thành tính năng đã có.
- Không thêm số liệu, khách hàng hay lời chứng thực. Không hứa tự gửi lại giao dịch chưa rõ kết quả
  hay vận hành không gián đoạn.
- Không nêu tên sản phẩm, hệ thống hay thương hiệu của bên thứ ba. `scripts/check-public-safety.mjs`
  chặn các từ này trên file được track; `site.test.mjs` quét lại artifact deploy.
- Không công khai sơ đồ triển khai, thành phần nội bộ, giao thức, thuật toán, tham số cấu hình hoặc
  quy trình kỹ thuật đủ chi tiết để tái tạo giải pháp. Sơ đồ công khai chỉ mô tả vai trò và quan hệ.
- Cập nhật đồng thời VI/EN, metadata SEO, nội dung hình vẽ và ảnh chia sẻ.
- Tài liệu nội bộ không thuộc website và không đưa vào gói deploy.

### Quy trình biên tập

1. Sửa cả `content/vi.mjs` và `content/en.mjs` (sửa thẳng trên giao diện web của GitHub cũng được)
2. Push lên `main` — hook `pre-commit`, `commit-msg` và `pre-push` tự chặn nếu có từ không được công khai

Hết. **GitHub tự build**: workflow chạy `npm run build`, sinh lại các trang và `sitemap.xml` rồi
deploy. Bạn không cần cài Node hay chạy lệnh gì ở máy.

Kiểm tra build chặn hai bản lệch cấu trúc, nhưng không kiểm chứng được nghĩa bản
dịch. Khi đổi nội dung, cần sửa và rà soát cả hai ngôn ngữ.

HTML commit trong repo chỉ để xem trước và để host tĩnh ở nơi khác; nó luôn bị workflow ghi đè trước
khi deploy, nên bản chạy trên `binean.com` không bao giờ cũ so với `content/`. Nếu bạn sửa nội dung
qua giao diện web mà không chạy `npm run build`, HTML trong repo sẽ lệch một nhịp — site vẫn đúng,
chỉ là bản xem trước cũ. Chạy `npm run build` khi nào tiện là khớp lại.

Khi cần thêm:

- **Thẻ, bước, câu hỏi:** thêm một phần tử vào `items` (hoặc `rows`, `points`) của khối, ở cả hai
  ngôn ngữ.
- **Mục menu:** thêm vào `nav`.
- **Kiểu khối mới:** thêm hàm vào `BLOCKS` trong `scripts/build.mjs` và style trong `style.css`.
- **Trang mới:** thêm vào `routes`, thêm `pages` ở cả hai ngôn ngữ và thêm route trong
  `scripts/site.test.mjs`. Gói deploy tự lấy thư mục trang từ `routes`.

### Ẩn hoặc đăng lại một trang

Trang ẩn nằm trong `hiddenRoutes` thay vì `routes` (`content/shared.mjs`). Nội dung vẫn ở `pages` của cả
hai ngôn ngữ và vẫn được kiểm cấu trúc, nhưng trang không được sinh ra, không vào sitemap hay gói deploy;
build xoá bản HTML đã sinh trước đó.

Để ẩn một trang:

1. Chuyển mục của trang từ `routes` sang `hiddenRoutes`.
2. Bỏ mọi liên kết tới trang đó trong `nav`, `footer` và các trang đang đăng, ở cả hai file nội dung.
3. Trong `scripts/site.test.mjs`: bỏ route và danh sách mục của trang, thêm route vào `retiredRoutes`.
4. Chạy `npm run test:site`.

Để đăng lại (ví dụ trang NOVA):

1. Chuyển mục từ `hiddenRoutes` về `routes`.
2. Khôi phục liên kết trong `nav` và `footer` ở cả `content/vi.mjs` và `content/en.mjs`.
3. Trong `scripts/site.test.mjs`: thêm lại route và danh sách mục của trang, bỏ route khỏi
   `retiredRoutes`, sửa hoặc bỏ test giữ nội dung trang ẩn.
4. Chạy `npm run test:site`.

---

## Cấu trúc thư mục

```text
/
├── index.html              # trang chủ tiếng Việt (sinh ra, đừng sửa tay)
├── ordo/index.html         # trang ORDO, tiếng Việt (sinh ra)
├── luna/index.html         # trang LUNA, tiếng Việt (sinh ra)
├── en/                     # ba trang tiếng Anh tương ứng (sinh ra)
├── 404.html                # trang lỗi song ngữ (sinh ra)
├── sitemap.xml             # sinh cùng lúc, có hreflang cho cả hai bản
├── content/
│   ├── shared.mjs          # thương hiệu, email, URL, đường dẫn, bốn nhóm, ảnh sản phẩm
│   ├── vi.mjs              # NGUỒN NỘI DUNG ba trang và trang NOVA đang ẩn, tiếng Việt
│   ├── en.mjs              # NGUỒN NỘI DUNG ba trang và trang NOVA đang ẩn, tiếng Anh
│   ├── eva-*.mjs           # để riêng, không dựng
│   └── echelon-*.mjs       # để riêng, không dựng
├── .githooks/              # pre-commit, commit-msg, pre-push (bật bằng npm run hooks)
├── scripts/
│   ├── build.mjs           # generator: content → HTML + sitemap
│   ├── figures.mjs         # dấu thương hiệu, icon, hệ mặt trời của hero
│   ├── check-content.mjs   # chặn hai bản ngôn ngữ lệch nhau và liên kết không có đích
│   ├── check-public-safety.mjs # chặn từ ngữ không được công khai
│   ├── stage-public.mjs    # đóng gói các trang và tài nguyên được phép deploy
│   ├── site.test.mjs       # kiểm trang, liên kết, nội dung và artifact deploy
│   ├── fetch-fonts.mjs     # tải font về tự host (chạy tay)
│   ├── render-social-cards.mjs # tạo ảnh chia sẻ (chạy tay)
│   └── serve.mjs           # dev server (chỉ dùng thư viện chuẩn Node)
├── assets/
│   ├── css/style.css       # toàn bộ style, theme sáng và tối
│   ├── css/fonts.css       # sinh bởi fetch-fonts.mjs
│   ├── fonts/              # Inter tự host, woff2 biến thiên + OFL.txt
│   ├── js/main.js          # theme, menu, viền header khi cuộn, hiện dần
│   └── images/             # dấu thương hiệu, favicon, ảnh chia sẻ
│       └── product/        # ảnh bản thiết kế (.webp)
├── CNAME                   # binean.com
├── robots.txt
└── .nojekyll               # Pages phục vụ file nguyên trạng, bỏ qua Jekyll
```

---

## Deploy lên GitHub Pages

Domain: [binean.com](https://binean.com) (file `CNAME`). DNS đã trỏ sẵn:
`binean.com` → A records `185.199.108–111.153`, `www.binean.com` → CNAME
`binean-zone.github.io`. GitHub Pages tự redirect `www` về apex.

`.github/workflows/deploy.yml` chạy khi:

| Sự kiện | Build | Deploy |
| --- | --- | --- |
| Push vào `main` | ✅ | ✅ |
| Pull request | ✅ | ❌ (chỉ kiểm tra) |
| Chạy tay ở tab Actions → *Run workflow* | ✅ | ✅ |

Các bước: kiểm tra publish safety theo range của push/PR (`--range ... --strict`, hoặc
`--all --history --strict` khi chạy tay) → `npm run build` →
`node --test scripts/site.test.mjs` → `node scripts/stage-public.mjs` → deploy bằng
`actions/deploy-pages`.
Script staging đóng gói trang chủ, trang 404, sitemap, robots, CNAME, `.nojekyll`,
`assets/`, các thư mục trang trong `routes` (`ordo/`, `luna/`) và các bản tiếng Anh vào `_site/`. Cây
`en/` được copy theo từng trang cho phép, không copy toàn bộ để tránh lọt trang chưa phát hành còn sót. Thư mục đích phải rỗng
để tránh lẫn file từ lần chạy trước. `content/`, `scripts/` và `docs/` **không** được publish.

Test dựng artifact bằng chính hàm staging dùng khi deploy, nên lỗi sinh trang nhưng quên copy thư
mục sẽ làm CI thất bại trước khi deploy. Khi thêm, bỏ hoặc ẩn trang, cập nhật
`routes`/`hiddenRoutes` và các route trong test; generator và staging tự theo đó.

Cần bật một lần trong repo:

- **Settings → Pages → Source: GitHub Actions**
- **Settings → Pages → Custom domain: `binean.com`**, rồi bật **Enforce HTTPS**
  (đổi custom domain sẽ khiến GitHub cấp lại chứng chỉ, mất vài phút mới bật được HTTPS)
- Nếu muốn *Run workflow* deploy được từ nhánh khác `main`: **Settings → Environments →
  `github-pages` → Deployment branches**, thêm nhánh đó vào danh sách cho phép

---

## Ghi chú kỹ thuật

- **Không dependency.** Không Tailwind, không AOS.js, không bundler. Hiệu ứng hiện dần
  dùng `IntersectionObserver`; hình vẽ là SVG và HTML/CSS, hệ mặt trời quay bằng CSS 3D thuần.
- **Theme sáng/tối.** Theo `prefers-color-scheme` cho tới khi người xem bấm đổi; lựa chọn được
  ghi nhớ trong `localStorage`. Một đoạn script inline trong `<head>` đặt theme đã chọn
  trước khi paint để không nhấp nháy màu.
- **Accessibility.** Có skip link, landmark, `aria-expanded` cho menu, focus ring rõ ràng,
  và tôn trọng `prefers-reduced-motion`.
- **SEO.** Title, meta description, canonical, Open Graph, Twitter Card và
  JSON-LD sinh từ khối `seo` của từng trang. Hai bản ngôn ngữ trỏ tới nhau bằng `hreflang`,
  bản tiếng Việt là `x-default`, và sitemap liệt kê cả hai.
- **Phiên bản tài nguyên.** CSS và JavaScript được gắn phiên bản theo nội dung khi build để trình
  duyệt hoặc CDN không dùng tài nguyên cũ với HTML mới sau deploy.
- **Không request ra ngoài.** Font Inter tự host trong `assets/fonts/`, sinh bởi
  `npm run fonts`. Inter phát hành theo SIL OFL 1.1; văn bản giấy phép ở
  `assets/fonts/OFL.txt` và được deploy cùng font. Mã của trang không tải gì từ máy chủ khác; dịch vụ
  mạng đứng trước site có thể chèn script đo lượt truy cập tổng hợp (không cookie), và ghi chú ở
  footer nói rõ điều này. Chữ mono dùng font hệ thống.
- **Cân nặng.** Trang chủ tiếng Việt khoảng 75 KB (HTML, CSS, JavaScript đã gzip và font), tiếng Anh
  khoảng 65 KB, chưa tính ảnh sản phẩm. Ảnh sản phẩm tải lười (`loading="lazy"`). Ảnh chia sẻ chỉ
  crawler mạng xã hội tải.
- **Trang 404.** GitHub Pages trả `404.html` cho mọi đường dẫn sai, kể cả dưới `/en/`,
  nên nó dùng đường dẫn tính từ gốc site và để nội dung song ngữ.

---

## Liên hệ

📧 [binean.enova@gmail.com](mailto:binean.enova@gmail.com)
