# NestJS Blog API with File Uploads

A production-ready **NestJS REST API** built with **Prisma** and **PostgreSQL (Neon)**, featuring **JWT authentication**, **posts management**, and **file uploads to Cloudinary**.

---

## 🚀 Features

- User authentication & authorization (JWT)
- CRUD operations for posts
- File upload & deletion using Cloudinary
- PostgreSQL database with Prisma ORM
- Modular NestJS architecture
- Environment-based configuration
- Prisma migrations

---

## 🧱 Tech Stack

- **Backend:** NestJS (TypeScript)
- **Database:** PostgreSQL (Neon)
- **ORM:** Prisma
- **Auth:** JWT
- **File Storage:** Cloudinary
- **File Uploads:** Multer

---

## 📂 Project Structure

```
src/
├── auth/            # Authentication & JWT
├── post/            # Posts module
├── file-upload/     # File upload logic
├── prisma/          # Prisma service
├── app.module.ts
└── main.ts

prisma/
├── schema.prisma
├── migrations/
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://...
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=xxxx
CLOUDINARY_API_KEY=xxxx
CLOUDINARY_API_SECRET=xxxx
```

---

## 📦 Installation

```bash
# install dependencies
npm install

# generate prisma client
npx prisma generate

# run migrations
npx prisma migrate dev

# start development server
npm run start:dev
```

---

## 📌 API Endpoints (Examples)

### Auth
- `POST /auth/register`
- `POST /auth/login`

### Posts
- `POST /posts`
- `GET /posts`
- `GET /posts/:id`
- `DELETE /posts/:id`

### File Upload
- `POST /file-upload/:postId`
- `DELETE /file-upload/:fileId`

---

## ☁️ File Upload Flow

1. File is uploaded via **Multer**
2. Stored temporarily on disk
3. Uploaded to **Cloudinary**
4. Metadata saved in PostgreSQL via Prisma
5. Local file removed

---

## 🧠 Error Handling

- Global exception handling via NestJS
- Proper HTTP status codes (`400`, `404`, `500`)
- Graceful handling of invalid IDs and upload failures

---

## 🧪 Future Improvements

- Role-based access control
- Pagination & filtering
- Refresh tokens
- Docker & CI/CD
- Unit & e2e testing

---

## 👨‍💻 Author

**Khaled**

Backend-focused software engineer passionate about clean architecture, APIs, and scalable systems.

---

## ⭐️ Support

If you like this project, give it a **star ⭐️** and feel free to fork or contribute!

