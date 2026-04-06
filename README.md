# Finance Backend - Zorvyn Assignment

## Tech Stack

- **Node.js & Express.js** - Server framework
- **MongoDB** - Database
- **JSON Web Token (JWT)** - Authentication
- **Zod** - Input Validation
- **Swagger** - API Documentation

## Features Implemented

- **User & Role Management**: RBAC (Role-Based Access Control) with Viewer, Analyst, and Admin roles.
- **Financial Records CRUD**: Soft deletes, Pagination, Search, Category filtering.
- **Dashboard Summary APIs**: Aggregation pipelines for totals and monthly trends natively in MongoDB.
- **Security & Error Handling**: Global custom error handler, Zod validation.

## Installation & Testing locally

1. **Install Dependencies**

```bash
npm install
```

2. **Setup Environment Variables**
   Configure the following in your `.env` file:

```env
MONGO_URI=your_mongodb_cluster_uri
JWT_SECRET=your_jwt_secret_token
PORT=5000
```

3. **Start the Server**

```bash
npm run dev
```

4. **Explore the Documentation**
   Visit `http://localhost:5000/api-docs` to access the interactive Swagger setup. From there, you can Register -> Login -> Copy JWT Token -> "Authorize" in Swagger to run Private Endpoints natively!

## Role System Overview

- `Viewer`: Can only access Dashboard Analytics endpoints.
- `Analyst`: Can access Dashboard + Read Financial Records.
- `Admin`: Full access, strictly handles Registrations and modifications.
