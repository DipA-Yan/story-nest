# 🪹 Story Nest

Story Nest is a modern, full-stack blogging platform designed for creators to share their stories with the world. It features a sleek, responsive design, robust authentication and interactive social features like likes, bookmarks and comments.

## ✨ Features

- **🔐 Secure Authentication**: Standard Email/Password signup and "One-Tap" Google OAuth integration.
- **📝 Powered Editor**: Create beautiful posts using a rich-text editor (React Quill).
- **🖼️ Image Management**: High-quality image uploads for profiles and post covers, powered by Cloudinary.
- **💬 Social Interaction**: Like posts, leave comments and bookmark your favorite stories.
- **🔍 Advanced Search**: Fast and intuitive search for both posts and users.
- **👤 Profile Customization**: Personalized profiles with bios, social links and custom avatars.
- **📧 Password Recovery**: Secure password reset flow using Google SMTP.
- **📱 Fully Responsive**: A premium glassmorphism UI that looks stunning on every device.

## 🚀 Tech Stack

- **Frontend**: React (Vite + TypeScript), TailwindCSS, TanStack Query, Zustand.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **Storage**: Cloudinary (Media).
- **Authentication**: JWT & Google OAuth 2.0.

---

## 🛠️ Installation & Setup

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB account (Atlas)
- Cloudinary account
- Google Cloud Console project (for OAuth)

### 2. Clone the Repository
```bash
git clone https://github.com/DipA-Yan/story-nest.git
cd story-nest
```

### 3. Server Configuration
Navigate to the `server` directory and install dependencies:
```bash
cd server
npm install
```
Create a `.env` file in the `server` folder and add your credentials:
```env
PORT=3100
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:5173
FRONTEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

GOOGLE_SMTP_USERNAME=your_email@gmail.com
GOOGLE_SMTP_PASSWORD=your_app_specific_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### 4. Client Configuration
Navigate to the `client` directory and install dependencies:
```bash
cd ../client
npm install
```
Create a `.env` file in the `client` folder:
```env
VITE_BACKEND_URL=http://localhost:3100
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

### 5. Running Locally
Start the backend server:
```bash
# In story-nest/server
npm run dev
```
Start the frontend dev server:
```bash
# In story-nest/client
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.
