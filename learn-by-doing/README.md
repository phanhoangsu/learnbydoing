# LEARN BY DOING

Website landing page chuyên nghiệp cho trung tâm đào tạo kỹ năng nghề nghiệp. Giải quyết bài toán **Skills Mismatch** — khoảng cách giữa kiến thức nhà trường và kỹ năng thực tế mà doanh nghiệp cần.

---

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tech Stack](#tech-stack)
- [Kiến trúc hệ thống](#kiến-trúc-hệ-thống)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Các tính năng](#các-tính-năng)
- [API Routes](#api-routes)
- [Cài đặt và chạy local](#cài-đặt-và-chạy-local)
- [Cấu hình biến môi trường](#cấu-hình-biến-môi-trường)
- [Kết nối Google Sheets](#kết-nối-google-sheets)
- [Deploy](#deploy)
- [Tuỳ chỉnh nội dung](#tuỳ-chỉnh-nội-dung)

---

-## Giới thiệu

**LEARN BY DOING** là một landing page dạng SaaS hiện đại, được xây dựng theo kiến trúc **Static-first JAMstack**. Website kết hợp nội dung tĩnh tốc độ cao với các tính năng động thông qua serverless functions:

- Chatbot AI tư vấn nghề nghiệp hoạt động 24/7 (OpenAI)
- Bài quiz đánh giá kỹ năng có chấm điểm tự động
- Form đăng ký tư vấn lưu dữ liệu vào Google Sheets
- Thư viện tài nguyên miễn phí
- Giao diện responsive, tối ưu cho mobile/tablet/desktop

---

## Tech Stack

| Hạng mục  | Công nghệ          | Phiên bản        |
| --------- | ------------------ | ---------------- |
| Framework | Next.js App Router | 15.3.4           |
| Ngôn ngữ  | TypeScript         | 5.x              |
| Styling   | Tailwind CSS       | 3.4.x            |
| Animation | Framer Motion      | 12.x             |
| Icons     | Lucide React       | 0.511.x          |
| AI        | OpenAI API         | SDK 4.x          |
| Database  | Google Sheets API  | googleapis 146.x |
| Runtime   | React              | 19.x             |
| Deploy    | Any hosting        | —                |

---

## Kiến trúc hệ thống

```
Static-first JAMstack + Component-Based UI + Serverless API
```

```
Browser
  │
  ├── Static Pages (SSR/SSG)          ← Next.js App Router
  │     └── Server Components         ← Hầu hết các section
  │         └── Client Components     ← ChatWidget, BookingForm, QuizSection
  │
  └── Dynamic API Calls
        ├── POST /api/chat             ← Serverless Function
        │     └── chat.controller.ts
        │           └── openai.service.ts → OpenAI API
        │
        └── POST /api/register         ← Serverless Function
              └── registration.controller.ts
                    └── googleSheets.service.ts → Google Sheets API
```

**Nguyên tắc thiết kế:**

- Server Components cho tất cả section tĩnh (không có state, không có event)
- Client Components chỉ dùng khi cần: `"use client"` cho ChatWidget, BookingForm, QuizSection, HeroSection, Navbar
- API keys chỉ tồn tại phía server — không bao giờ expose ra frontend
- Data giả (fake data) lưu trong `src/data/` — không cần database

---

## Cấu trúc thư mục

```
learn-by-doing/
│
├── src/
│   │
│   ├── app/                          # Next.js App Router
│   │   ├── page.tsx                  # Trang chủ — ghép tất cả sections
│   │   ├── layout.tsx                # Root layout, metadata SEO
│   │   ├── globals.css               # Global styles, scrollbar custom
│   │   └── api/
│   │       ├── chat/route.ts         # POST /api/chat — AI Chatbot
│   │       └── register/route.ts     # POST /api/register — Đăng ký tư vấn
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx            # Thanh điều hướng cố định, responsive
│   │   │
│   │   ├── sections/                 # Các section của landing page
│   │   │   ├── HeroSection.tsx       # Banner đầu trang, CTA buttons
│   │   │   ├── ProblemSection.tsx    # Vấn đề Skills Mismatch, 3 cards + stats
│   │   │   ├── FeatureSection.tsx    # 6 tính năng nổi bật
│   │   │   ├── AiCoachSection.tsx    # Giới thiệu AI Coach + embed ChatWidget
│   │   │   ├── QuizSection.tsx       # Quiz 7 câu có kết quả và lộ trình học
│   │   │   ├── ResourceSection.tsx   # Thư viện tài nguyên 6 card
│   │   │   ├── SuccessStoriesSection.tsx  # 4 câu chuyện thành công + stats
│   │   │   ├── BookingSection.tsx    # Form đăng ký tư vấn
│   │   │   └── Footer.tsx            # Footer + scroll-to-top button
│   │   │
│   │   └── ui/                       # UI components tái sử dụng
│   │       ├── Button.tsx            # Button 3 variants: primary/secondary/outline
│   │       ├── SectionTitle.tsx      # Tiêu đề section có badge + subtitle
│   │       ├── ChatWidget.tsx        # Chatbox AI — "use client"
│   │       ├── BookingForm.tsx       # Form đăng ký — "use client"
│   │       ├── QuizCard.tsx          # Hiển thị 1 câu hỏi quiz
│   │       ├── FeatureCard.tsx       # Card tính năng có hover animation
│   │       ├── ResourceCard.tsx      # Card tài nguyên có nút Download
│   │       └── StoryCard.tsx         # Card testimonial
│   │
│   ├── services/                     # Tầng gọi external API (server-only)
│   │   ├── openai.service.ts         # Giao tiếp OpenAI, system prompt Career Coach
│   │   └── googleSheets.service.ts   # Ghi dữ liệu vào Google Sheets
│   │
│   ├── controllers/                  # Tầng xử lý business logic
│   │   ├── chat.controller.ts        # Nhận message → gọi openai.service
│   │   └── registration.controller.ts # Nhận form data → gọi googleSheets.service
│   │
│   ├── data/                         # Fake static data (không cần DB)
│   │   ├── features.data.ts          # 6 feature cards
│   │   ├── quiz.data.ts              # 7 câu hỏi quiz + 3 cấp độ kết quả
│   │   ├── resources.data.ts         # 6 tài nguyên thư viện
│   │   └── stories.data.ts           # 4 câu chuyện thành công
│   │
│   ├── lib/                          # Utilities dùng chung
│   │   ├── env.ts                    # Đọc và validate environment variables
│   │   ├── utils.ts                  # cn(), generateId(), formatDate()...
│   │   └── validation.ts             # Validate input cho chat và registration
│   │
│   └── types/
│       └── index.ts                  # TypeScript interfaces toàn project
│
├── public/
│   └── images/                       # Thư mục ảnh tĩnh
│
├── .env.local                        # Biến môi trường local (KHÔNG commit)
├── .env.example                      # Template biến môi trường
├── next.config.ts                    # Next.js config
├── tailwind.config.ts                # Theme màu sắc Tailwind
├── tsconfig.json                     # TypeScript config
└── package.json
```

---

## Các tính năng

### 1. Hero Section

- Logo + headline + subheadline
- 2 nút CTA: "Start Free Assessment" và "Talk to AI Coach"
- 4 trust badges: 24/7 AI Coach, CV Support, Interview Skills, Teamwork Training
- Hiệu ứng background gradient động

### 2. Problem Section

- Giải thích vấn đề Skills Mismatch bằng ngôn ngữ đơn giản
- 3 cards: Thiếu kinh nghiệm thực tế / Kỹ năng giao tiếp & teamwork yếu / Không có định hướng nghề nghiệp
- Mỗi card có icon, mô tả và số thống kê minh hoạ

### 3. Feature Section

- 6 feature cards với hover animation (Framer Motion)
- Landing Page, AI Career Coach, Assessment Quiz, Resource Library, Success Stories, Booking

### 4. AI Career Coach (Dynamic)

- Chatbox giao tiếp thời gian thực
- Gửi POST request đến `/api/chat`
- Serverless Function gọi OpenAI API
- AI được lập trình như một Career Coach — chỉ tư vấn nghề nghiệp và kỹ năng, tự động redirect nếu hỏi ngoài chủ đề
- 4 gợi ý câu hỏi nhanh
- Hiển thị trạng thái "Thinking..." khi đợi AI

### 5. Assessment Quiz (Dynamic — client-side)

- 7 câu hỏi trắc nghiệm: Communication, Teamwork, Problem-Solving, Time Management, Career Readiness, Interview Confidence, CV Preparation
- Progress bar, điều hướng Prev/Next, chấm điểm câu đã trả lời
- Chấm điểm tự động sau submit
- 3 cấp độ kết quả:
  - **Beginner** (0–2 điểm)
  - **Developing** (3–5 điểm)
  - **Job Ready** (6–7 điểm)
- Hiển thị lộ trình học tập cá nhân hoá theo kết quả

### 6. Resource Library

- 6 resource cards: CV Template, Interview Checklist, Career Roadmap, Teamwork Guide, Communication Guide, Time Management Planner
- Mỗi card có icon, danh mục, loại file (PDF/DOCX/XLSX) và nút Download

### 7. Success Stories

- 4 câu chuyện học viên: Minh Anh, Khoa Nguyen, Linh Tran, Duc Pham
- Mỗi story có tên, vai trò, quote, kết quả đạt được
- 4 stats: 2,000+ Students, 94% Satisfaction, 3 Weeks Average, 24/7 AI Coach

### 8. Booking / Contact Form (Dynamic)

- Form 6 trường: Tên, Email, SĐT, Trạng thái hiện tại, Kỹ năng cần cải thiện, Tin nhắn
- Validate phía client trước khi gửi
- Gửi POST request đến `/api/register`
- Serverless Function lưu dữ liệu vào Google Sheets
- Hiển thị thông báo thành công hoặc lỗi rõ ràng

### 9. Navbar

- Cố định trên cùng, đổi nền khi scroll
- Smooth scroll đến các section
- Responsive: hamburger menu trên mobile

### 10. Footer

- Logo, mô tả ngắn
- Quick links, links tài nguyên
  **LEARN BY DOING** là một landing page dạng SaaS hiện đại, được xây dựng theo kiến trúc **Static-first JAMstack**. Website kết hợp nội dung tĩnh tốc độ cao với các tính năng động thông qua serverless functions:

## API Routes

### `POST /api/chat`

Gọi OpenAI để nhận tư vấn nghề nghiệp.

**Request body:**

```json
{
  "message": "How can I improve my CV?"
}
```

**Response thành công (200):**

```json
{
  "answer": "Here are 5 tips to improve your CV..."
}
```

**Response lỗi (400/500):**

```json
{
  "error": "message is required and must be a non-empty string."
}
```

---

### `POST /api/register`

Lưu thông tin đăng ký tư vấn vào Google Sheets.

**Request body:**

```json
{
  "fullName": "Nguyen Van A",
  "email": "a@example.com",
  "phone": "0912345678",
  "currentStatus": "Student",
  "skillNeed": "CV",
  "message": "Tôi muốn cải thiện CV của mình"
}
```

**Response thành công (200):**

```json
{
  "success": true,
  "message": "Registration saved successfully."
}
```

**Dữ liệu lưu vào Google Sheet theo thứ tự:**

```
Timestamp | Full Name | Email | Phone | Current Status | Skill Need | Message
```

---

## Cài đặt và chạy local

### Yêu cầu

- Node.js 18 trở lên
- npm

### Các bước

## Deploy

## Deploy to your preferred hosting provider that supports Next.js (e.g., platforms that run Node/Edge functions). Configure the required environment variables in that platform's project settings or UI. Do not store secrets in the repository.

## Cấu hình biến môi trường

Tạo file `.env.local` ở thư mục gốc với nội dung:

|

# OpenAI

OPENAI_API_KEY=sk-...your-key-here...
OPENAI_MODEL=gpt-4.1-mini

# Google Sheets

GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----

````

> **Lưu ý quan trọng:** File `.env.local` đã được thêm vào `.gitignore`. Không bao giờ commit file này lên GitHub.

### Lấy OpenAI API Key

1. Đăng nhập tại [platform.openai.com](https://platform.openai.com)
2. Vào **API Keys** → **Create new secret key**
3. Copy key và dán vào `OPENAI_API_KEY`

---

## Kết nối Google Sheets

### Bước 1 — Tạo Google Cloud Project

1. Vào [console.cloud.google.com](https://console.cloud.google.com)
2. Tạo project mới hoặc chọn project có sẵn

### Bước 2 — Bật Google Sheets API

1. Vào **APIs & Services** → **Library**
2. Tìm **Google Sheets API** → **Enable**

### Bước 3 — Tạo Service Account

1. Vào **APIs & Services** → **Credentials**
2. **Create Credentials** → **Service Account**
3. Đặt tên, nhấn **Done**
4. Click vào service account vừa tạo → tab **Keys**
5. **Add Key** → **Create new key** → chọn **JSON** → **Create**
6. File JSON sẽ được tải về tự động

### Bước 4 — Lấy credentials từ file JSON

Mở file JSON tải về, copy các giá trị:

```json
{
  "client_email": "→ đây là GOOGLE_SERVICE_ACCOUNT_EMAIL",
  "private_key": "→ đây là GOOGLE_PRIVATE_KEY"
}
````

Dán vào `.env.local`. Với `GOOGLE_PRIVATE_KEY`, giữ nguyên format bao gồm `-----BEGIN PRIVATE KEY-----` và `-----END PRIVATE KEY-----`.

### Bước 5 — Tạo Google Sheet

1. Tạo Google Sheet mới tại [sheets.google.com](https://sheets.google.com)
2. Thêm tiêu đề cột ở hàng đầu tiên (Sheet1):

| A         | B         | C     | D     | E              | F          | G       |
| --------- | --------- | ----- | ----- | -------------- | ---------- | ------- |
| Timestamp | Full Name | Email | Phone | Current Status | Skill Need | Message |

3. Copy Sheet ID từ URL:
   `https://docs.google.com/spreadsheets/d/**[SHEET_ID]**/edit`

4. Dán vào `GOOGLE_SHEET_ID`

### Bước 6 — Chia sẻ quyền truy cập

1. Trong Google Sheet, nhấn **Share**
2. Dán email service account (`GOOGLE_SERVICE_ACCOUNT_EMAIL`) vào ô share
3. Chọn quyền **Editor**
4. Nhấn **Share**

---

## Tuỳ chỉnh nội dung

Tất cả nội dung fake data nằm trong `src/data/` — chỉnh sửa trực tiếp không cần đụng vào components:

| File                | Nội dung                                    |
| ------------------- | ------------------------------------------- |
| `features.data.ts`  | 6 feature cards (icon, tiêu đề, mô tả, màu) |
| `quiz.data.ts`      | 7 câu hỏi quiz và 3 cấp độ kết quả          |
| `resources.data.ts` | 6 tài nguyên thư viện                       |
| `stories.data.ts`   | 4 câu chuyện thành công                     |

Để thay đổi thông tin liên hệ (email, phone), chỉnh trong `BookingSection.tsx` và `Footer.tsx`.

---

## Scripts

```bash
npm run dev      # Chạy dev server tại localhost:3000
npm run build    # Build production
npm start        # Chạy production server
npm run lint     # Kiểm tra lỗi ESLint
```

---

## Liên hệ

- Email: thunderbolt26@gmail.com
- Phone: 0962713569

---

_© 2026 LEARN BY DOING. Built with Next.js + OpenAI + Google Sheets._
