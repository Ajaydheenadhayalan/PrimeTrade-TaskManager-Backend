# PrimeTrade Task Manager - Backend API

A RESTful API for task management with JWT authentication, built with Node.js, Express, and MongoDB.

## 🚀 Features

- User authentication (signup/login) with JWT
- Password hashing with bcrypt
- Profile management
- Task CRUD operations
- Search and filter tasks
- Protected routes with JWT middleware
- Input validation
- API versioning (/api/v1)

## 📋 Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5001
NODE_ENV=production
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-url.vercel.app
```

### 4. Seed Database (Optional)

```bash
npm run seed
```

### 5. Run the server

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login user

### Profile (Protected)
- `GET /api/v1/me` - Get current user profile
- `PUT /api/v1/me` - Update user profile

### Tasks (Protected)
- `GET /api/v1/tasks` - Get all user tasks (with search/filter)
- `POST /api/v1/tasks` - Create new task
- `GET /api/v1/tasks/:id` - Get single task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

### Health Check
- `GET /api/v1/health` - Server health check

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 🌐 Deployment

### Railway Deployment

1. Create a new project on [Railway](https://railway.app)
2. Connect your GitHub repository
3. Add environment variables in Railway dashboard
4. Deploy!

Railway will automatically detect the Node.js app and run `npm start`.

### Environment Variables for Production

Make sure to set these in your Railway dashboard:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - A strong random secret key
- `FRONTEND_URL` - Your frontend URL (for CORS)
- `NODE_ENV` - Set to `production`

## 📝 Demo Credentials

After seeding the database:
- Email: `john@example.com` | Password: `password123`
- Email: `jane@example.com` | Password: `password123`
- Email: `demo@example.com` | Password: `demo123`

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Input validation on all endpoints
- CORS configuration
- Environment variable protection

## 📄 License

MIT

---

**Built for PrimeTrade Frontend Developer Assignment**
