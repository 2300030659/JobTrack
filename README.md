# JobTrack – Job Application Management System

JobTrack is a MERN stack web application designed to help users manage and track their job applications in one place. Users can add, view, update, delete, search, filter and sort their job application records through a simple, responsive dashboard.

## Features

- Dashboard with job application statistics.
- Add new job applications.
- View all applications in a table.
- Edit application details.
- Delete applications.
- Search applications by company name or job role.
- Filter applications by status.
- Sort applications by applied date.
- View application notes through a popup.
- Responsive interface for desktop, tablet and mobile screens.

## Technology Stack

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

## Project Architecture

JobTrack follows a frontend-backend architecture using the MERN stack.

**Application workflow:**

1. The React frontend displays the dashboard and application management interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Controllers handle application operations using Mongoose.
5. MongoDB stores the application records.
6. The backend sends responses to the frontend, which updates the interface.

## Project Structure

```text
JobTrack/
│
├── client/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   └── code0/
│       ├── activity-1/
│       ├── activity-2/
│       ├── activity-3/
│       ├── activity-4/
│       └── activity-5/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/2300030659/JobTrack.git
cd JobTrack
```

### 2. Install backend dependencies

Open a terminal:

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

Add your MongoDB connection details:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 4. Start the backend

From the `server` folder:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Install frontend dependencies

Open a second terminal from the project root:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

Make sure MongoDB is accessible and the backend is running before using the application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create a new application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing and Verification

The following manual checks were performed during development:

- Tested application CRUD operations using Postman.
- Tested adding, viewing, editing and deleting applications through the frontend.
- Checked search functionality.
- Checked filtering by application status.
- Checked sorting by applied date.
- Tested the application notes popup.
- Tested responsive layouts at desktop, tablet and mobile screen sizes.
- Successfully ran the frontend production build using `npm run build`.

**Testing note:** Testing was performed manually. Automated frontend and backend unit or integration test suites have not been added.

## AI Tool Usage – Code0

The Code0 VS Code extension was used as part of the development process for project analysis, code reviews, testing guidance and improvement recommendations.

Five Code0 activities were completed.

### Activity 1 – Project Architecture Analysis

- **Task:** Review the frontend and backend project structure, components, routes, controllers, models and data flow.
- **Code0 assistance:** Analyzed the MERN architecture and identified areas for improvement.
- **Independent verification:** Compared the findings with the existing project structure and source code.
- **Outcome:** Understood the application architecture and identified opportunities to improve code organization.

**Evidence:** [View Activity 1 screenshots](screenshots/code0/activity-1/)

### Activity 2 – Backend API Review

- **Task:** Review Express routes, controllers, MongoDB schema, CRUD operations and error handling.
- **Code0 assistance:** Identified validation, error-handling and API security improvement areas.
- **Independent verification:** Compared recommendations with the backend implementation and API behavior.
- **Outcome:** Prepared recommendations for improving backend reliability.

**Evidence:** [View Activity 2 screenshots](screenshots/code0/activity-2/)

### Activity 3 – Frontend Code Review

- **Task:** Review React state management, CRUD operations, search, filtering, sorting, notes popup and responsive styling.
- **Code0 assistance:** Identified maintainability issues, duplicate logic and opportunities to improve API configuration and user feedback.
- **Independent verification:** Compared findings with the frontend implementation and manually tested existing features.
- **Outcome:** Identified opportunities to improve frontend organization and maintainability.

**Evidence:** [View Activity 3 screenshots](screenshots/code0/activity-3/)

### Activity 4 – Testing and Debugging Readiness Review

- **Task:** Review testing readiness and prepare test scenarios for frontend and backend workflows.
- **Code0 assistance:** Suggested test cases for CRUD operations, invalid inputs, API errors, database failures, search, filtering and sorting.
- **Independent verification:** Compared suggested scenarios with implemented features and previously performed manual tests.
- **Outcome:** Prepared a testing plan and identified the absence of automated tests.

**Evidence:** [View Activity 4 screenshots](screenshots/code0/activity-4/)

### Activity 5 – Final Code Quality Review

- **Task:** Review code organization, naming conventions, duplicate code, maintainability, environment configuration and README documentation.
- **Code0 assistance:** Identified improvement areas and prioritized recommendations before GitHub submission.
- **Independent verification:** Compared the review findings with the existing project structure and implementation.
- **Outcome:** Prepared recommendations for improving maintainability, security, testing and documentation.

**Evidence:** [View Activity 5 screenshots](screenshots/code0/activity-5/)

**Note:** Code0 was used for analysis, reviews and recommendations in these five activities. These review activities did not automatically modify project files. Implementation and manual verification were handled separately.

## Known Limitations

- User authentication and authorization are not implemented.
- Automated frontend and backend test suites are not included.
- Pagination and server-side filtering are not implemented.
- The frontend API base URL is currently configured for local development.
- Some frontend code can be further modularized.
- Additional API security and centralized error-handling improvements are recommended.

## Future Improvements

- Implement user registration and login.
- Add pagination and server-side filtering.
- Introduce automated testing.
- Improve frontend component separation.
- Implement centralized error handling.
- Improve API security.
- Support deployment with environment-specific configuration.

## Author

Developed as a MERN Stack Software Developer Intern technical assessment project.

**GitHub Repository:**  
https://github.com/2300030659/JobTrack