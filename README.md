 # Blog REST API

 Small RESTful Blog API built with Express and MongoDB. Features include user authentication (JWT), category management, and file uploads to AWS S3.

 ## Quick start

 1. Install dependencies

 ```bash
 npm install
 ```

 2. Create a `.env` file with required environment variables (see below).

 3. Start in development (nodemon):

 ```bash
 npm start
 ```

 The server entrypoint is `index.js` and the Express app is configured in `app.js`.

 ## Environment variables

 Required keys (placed in your `.env`):

 - `PORT` — server port (e.g., 6969)
 - `CONNECTION_URL` — MongoDB connection string
 - `JWT_SECRET` — secret for signing JWT tokens
 - `SENDER_EMAIL` — SMTP account email for sending verification/forgot password codes
 - `EMAIL_PASSWORD` — SMTP account password
 - `AWS_ACCESS_KEY` / `AWS_SECRET_ACCESS_KEY` / `AWS_BUCKET_NAME` / `AWS_REGION` — for S3 uploads

 ## Important routes (base `/api/v1`)

 - `POST /auth/signup` — register
 - `POST /auth/signin` — login (returns JWT token)
 - `PUT /auth/update-profile` — update current user (requires auth)
 - `POST /category` — add category (requires admin)
 - `POST /file/upload` — upload image file (`multipart/form-data`, field `image`) (requires auth)
 - `GET /file/signed-url?key=<s3-key>` — get a short-lived signed GET URL for an uploaded file (requires auth)
 - `DELETE /file/delete-file?key=<s3-key>` — delete a file from S3 and DB (requires auth)

 ## Database models

 - `User` — users with `name`, `email`, `password`, `role`, verification codes
 - `Category` — blog categories with `title`, `desc`, `updatedBy`
 - `File` — uploaded files stored with `key`, `size`, `mimetype`, `createdBy`

 ## Known issues & fixes applied

 - Fixed SMTP auth bug in `utils/sendEmail.js` (now uses `SENDER_EMAIL`).
 - Fixed missing leading slash in `routes/auth.js` for `update-profile` route.
 - Removed an unused circular import from `routes/auth.js` that caused a warning.
 - Corrected `multer.single("image")` usage in `routes/file.js` (removed extra argument).
 - Fixed `controllers/file.js` to pass the `key` to `signedUrl(key)` and to use the correct `FileModel` when deleting DB records.
 - Removed duplicate response in `controllers/auth.js` `changePassword` handler.

 ## Developer notes

 - Validation is handled via `express-validator` in `validators/` and mapped by `validators/validate.js` into a flat JSON object.
 - Authentication middleware: `middlewares/isAuth.js` expects `Authorization: Bearer <token>` header and attaches `req.user`.
 - File uploads use `multer` with memory storage; `utils/awsS3.js` uploads `file.buffer` to S3.
 - Controller responses follow a consistent shape: `{ code, status, message, data }`.
