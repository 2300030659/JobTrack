
# JobTrack – Job Application Management System

JobTrack is a MERN stack web application designed to help users manage and track their job applications efficiently.

## Features

- Dashboard with application statistics
- Add new job applications
- View all applications in a table
- Edit application details
- Delete applications
- Search by company name or job role
- Filter applications by status
- Sort applications by applied date
- View application notes through a popup
- Responsive user interface

## Tech Stack

### Frontend
- React.js
- Vite
- CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

JobTrack/
├── client/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md

## Installation

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Install frontend dependencies

cd client
npm install

### 3. Install backend dependencies

cd ../server
npm install

### 4. Configure environment variables

Create a .env file inside the server folder.

Add your own configuration:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Never upload your .env file to GitHub.

### 5. Run the backend

npm run dev

### 6. Run the frontend

Open another terminal:

cd client
npm run dev

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/applications | Get all applications |
| POST | /api/applications | Add application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Author

Developed as a MERN Stack Software Developer Intern technical assessment project.
