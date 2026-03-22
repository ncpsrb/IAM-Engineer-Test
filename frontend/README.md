# User Management Frontend

UI sederhana untuk mengelola users dengan JavaScript vanilla dan JWT authentication.

## Fitur

- ✅ **Authentication**: Login dengan JWT token
- ✅ Form input user (name & email) - **Protected**
- ✅ Tampilkan list user dari API - **Protected**
- ✅ Delete user - **Protected**
- ✅ Handle loading state (spinner saat fetch)
- ✅ Handle error state (pesan error jika API gagal)
- ✅ Auto-logout pada token expired

## Login Credentials

```
Username: admin
Password: admin123
```

## Cara Menjalankan

1. **Pastikan backend berjalan:**
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

2. **Jalankan frontend:**
   - Buka `frontend/index.html` di browser
   - Atau gunakan live server extension di VS Code
   - Atau jalankan simple HTTP server:
     ```bash
     cd frontend
     python -m http.server 5500
     ```
     Lalu buka http://localhost:5500

## Alur Penggunaan

1. **Login** dengan credentials di atas
2. **Kelola users**: tambah, lihat, hapus
3. **Logout** untuk mengakhiri session

## API Endpoints (Protected)

- `POST /login` - Login dan dapat JWT token
- `GET /users` - Ambil semua users (butuh JWT)
- `POST /users` - Buat user baru (butuh JWT)
- `DELETE /users/{id}` - Hapus user (butuh JWT)

## Struktur File

```
frontend/
├── index.html    # UI utama dengan login & user management
└── script.js     # Logic JavaScript dengan JWT handling
```