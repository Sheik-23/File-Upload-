# FormData File Upload — Full Example

## Project Structure

```
formdata-upload/
├── backend/
│   ├── server.js       ← Express + Multer
│   ├── package.json
│   └── uploads/        ← uploaded files saved here (auto-created)
└── frontend/
    └── index.html      ← upload UI with preview + progress bar
```

## Setup & Run

### Step 1 — Install backend dependencies
```bash
cd backend
npm install
```

### Step 2 — Start the backend server
```bash
node server.js
# Server running at http://localhost:3000
```

### Step 3 — Open the frontend
Open `frontend/index.html` directly in your browser.
(No setup needed — it's plain HTML)

---

## How it works

1. User picks a file via the file input or drag & drop
2. Frontend creates a `FormData` object and appends the file + username
3. `XMLHttpRequest` sends it to `POST http://localhost:3000/upload`
4. `multer` middleware on the backend parses the multipart data
5. File is saved to the `uploads/` folder with a unique timestamp name
6. Backend responds with the file URL
7. Frontend shows success with a clickable link

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /upload | Upload a file (multipart/form-data) |
| GET  | /files  | List all uploaded files |
| GET  | /uploads/:filename | Access uploaded file directly |

## FormData Fields

| Field | Type | Description |
|-------|------|-------------|
| photo | File | The file being uploaded |
| username | String | Name of the uploader |
