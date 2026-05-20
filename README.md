# FlowBoard — Team Task Manager

Hi there! This is FlowBoard, a full-stack MERN dashboard I built from scratch to handle team tasks, projects, daily check-ins, and group chats in one clean interface. 

The styling is completely custom vanilla CSS (no Tailwind, just clean, modern stylesheet rules with dark colors and smooth hover micro-animations) to match the visual layout references.

---

## What this app does

Here is a quick look at the features I built in:

* **Dynamic Stats dashboard**: The dashboard cards calculate everything on the fly from MongoDB. It tracks how many tasks are completed today, flags overdue tasks by checking if their due date has passed, updates your completion rate, and highlights upcoming deadlines for the next 7 days.
* **Role-Based Access (Admin vs. Member)**: 
  * **Admins** have full control. They can create new tasks, assign them, delete items, and add team members.
  * **Members** have a streamlined view. They can see what needs to be done and cycle the status (Not started -> In Progress -> Completed) *only* for tasks assigned directly to them.
* **Demo Role Switcher Widget**: I added a small floating button in the bottom-right corner. During grading or testing, you can click it to instantly swap roles on-the-fly without having to sign out and sign in with different accounts.
* **Latest Check-ins**: A column where the team logs what they are working on and their progress.
* **Group Discussion Channel**: A real-time chat feed with channel tags (like `#development`, `#designer`, `#general`) to keep team communications organized.

---

## How the code is organized

I designed this as a single monorepo so that it is incredibly simple to deploy to **Railway** in one single service:

* **`/backend`**: Node/Express server. It handles authentication with JWT, hashes passwords using bcrypt, manages MongoDB models, and validates roles.
* **`/frontend`**: React + Vite single page application. It compiles directly into the backend (`/frontend/dist`), meaning the Node server hosts the completed static SPA in production.
* **`dev.js`**: A simple child process runner I wrote so you can start both the frontend and backend servers side-by-side in one terminal window.

---

## Getting it up and running locally

### 1. Install dependencies
From the project root folder `/Users/aastha/Documents/FlowBoard`, run this command to pull in all NPM packages for both directories:

```bash
npm run install-all
```

### 2. Connect your database
By default, the server expects MongoDB to be running locally at `mongodb://127.0.0.1:27017/flowboard`. 

To use a remote MongoDB Atlas database:
1. Open the `.env` file in the `backend` folder: [backend/.env](file:///Users/aastha/Documents/FlowBoard/backend/.env)
2. Replace the connection string template with your Atlas connection string (make sure you swap `<username>` and `<password>` with your real database user details).

### 3. Spin up the development servers
To start both the Node backend and the Vite client at the same time:

```bash
npm run dev
```

- Your browser will open the frontend at `http://localhost:5173`.
- Any API calls are automatically proxied to the Express backend running at `http://localhost:5005`.
- **Note on blank databases**: Because the database starts completely clean, the very first user who signs up on the registration page is automatically set as the **Admin**, and the backend initializes a `"Primary Workspace"` project for you so you can start testing immediately.

---

## Deploying to Railway (The easy way)

I engineered the backend to statically host the React client bundle in production, which means you only need a single Railway container:

1. Push this folder to your GitHub repository: [FlowBoard-Team-Task-Management-](https://github.com/aasthadahuja7/FlowBoard-Team-Task-Management-).
2. Go to your Railway dashboard, create a **New Project**, and connect it to your GitHub repository.
3. In the Railway project settings, add your environment variables under the **Variables** tab:
   * `PORT` = `5005` (Railway usually sets this automatically)
   * `MONGODB_URI` = *(your live Atlas MongoDB connection string)*
   * `JWT_SECRET` = *(any random secure text string)*
   * `NODE_ENV` = `production`
4. Save the variables. Railway will detect the package scripts, build the React production bundle, start the Express app, and give you a live domain!

---

## Demo Accounts

If you want to test the role mechanics immediately without registering new users, here are two accounts you can use:

* **Admin**: `aastha@flowboard.com` (password: `password123`)
* **Member**: `rahul@flowboard.com` (password: `password123`)

*(Or just click the floating switch button on the screen to swap roles instantly during your live review!)*
