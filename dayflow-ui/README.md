# Flow Tasks

Build a professional, modern, responsive frontend for a full-stack Task Management web application called TaskFlow.

IMPORTANT ARCHITECTURE CONSTRAINT:
This request is ONLY for the frontend UI and React frontend structure.

Do NOT create or configure Supabase.
Do NOT create a database.
Do NOT create authentication.
Do NOT create a backend.
Do NOT use Lovable Cloud as the application's backend.
Do NOT connect to any database or external API yet.

The real backend will later be built separately using:

Node.js

Express.js

REST APIs

The real database will later be:

MySQL

The frontend should be structured so it can easily consume our own REST APIs later.

TECH STACK

Use:

React

JavaScript

Modern CSS / Tailwind if appropriate

React components

React hooks where needed

Do NOT use TypeScript.

APPLICATION PURPOSE

TaskFlow is a personal task management application.

The user should be able to:

Create tasks

View tasks

Edit tasks

Delete tasks

Mark tasks as completed or pending

Select a date

View tasks for a particular date

Search tasks

Filter tasks

Assign task priority

Download the selected day's tasks as a PDF later

For this first frontend version, use realistic mock/local data only. The backend/API integration will be added later.

DESIGN DIRECTION

Create a premium, clean and professional productivity dashboard.

The design should feel like a real modern SaaS productivity application rather than a basic student Todo app.

Visual direction:

Clean

Minimal

Modern

Professional

Elegant

Spacious

Excellent typography

Subtle shadows

Rounded cards

Clear hierarchy

Smooth hover/focus states

Accessible contrast

Responsive layout

Avoid:

Excessive gradients

Excessive animations

Cartoonish illustrations

Overly bright colors

Cluttered UI

Generic template appearance

Use a sophisticated neutral/light theme with one tasteful accent color.

MAIN DASHBOARD

Create a responsive dashboard with:

TOP NAVBAR

Include:

TaskFlow logo/name

Dashboard navigation

A clean user/profile area

Responsive mobile menu

Keep the navbar compact and professional.

SIDEBAR / NAVIGATION

On desktop, provide a clean sidebar containing:

Dashboard

Today

Upcoming

Completed

The sidebar should collapse or transform appropriately on smaller screens.

DASHBOARD HEADER

Show:

"Good morning 👋"

Then:

"Manage your tasks and stay productive."

Include the current selected date.

Add a prominent:

"+ Add Task"

button.

SUMMARY CARDS

Create four compact statistics cards:

Total Tasks

Completed

Pending

High Priority

Use realistic mock numbers.

These values will later come dynamically from the backend.

DATE SECTION

Create a visually polished date navigation section.

Include:

Previous day button

Current selected date

Next day button

Calendar/date picker

Example:

< Previous | Monday, August 11, 2026 | Next >

When a date changes, the displayed task list should update using local/mock data for now.

Structure the code so this can later be connected to:

GET /api/tasks?date=YYYY-MM-DD

SEARCH AND FILTER AREA

Create a clean toolbar containing:

Search input

Priority filter

Status filter

Date filter

Status options:

All

Pending

Completed

Priority options:

All

High

Medium

Low

Search should filter the current mock tasks on the frontend for now.

TASK LIST

Create a polished task list/card system.

Each task should show:

Checkbox/completion control

Task title

Description

Date

Priority badge

Completion status

Edit button

Delete button

Example tasks:

"Complete React Practice"
"Study Express.js"
"Practice SQL Queries"
"Build Task API"
"Review Project Documentation"

Make completed tasks visually distinct but still readable.

ADD TASK MODAL

Clicking "+ Add Task" should open a professional modal.

Fields:

Task title

Description

Date

Priority

Priority:

High

Medium

Low

Buttons:

Cancel

Add Task

For now, add the task to local React state/mock data.

Do NOT call any backend API yet.

EDIT TASK

Clicking Edit should open the same style modal with existing task information pre-filled.

Allow the user to modify:

Title

Description

Date

Priority

Status

Save changes into local React state for now.

DELETE TASK

When Delete is clicked, show a confirmation dialog.

Example:

"Are you sure you want to delete this task?"

Buttons:

Cancel

Delete

For now, delete from local React state.

COMPLETE TASK

The checkbox should toggle:

Pending

Completed

Completed tasks should have:

Different visual styling

Strikethrough title where appropriate

Updated status badge

PDF DOWNLOAD BUTTON

Include a visible:

"Download PDF"

button near the date/task section.

IMPORTANT:
Do not implement the actual PDF generation yet.

For now, create the button and structure the frontend so we can later connect it to our PDF functionality.

The future flow will be:

Selected Date
→ Fetch tasks from Node/Express API
→ Generate PDF
→ Download PDF

EMPTY STATE

If there are no tasks for the selected date, show a professional empty state:

"No tasks for this day"

"You're all caught up. Add a new task to get started."

Include:
"+ Add Task"

LOADING STATE

Create a reusable loading state/skeleton component that can later be used while fetching data from the backend API.

ERROR STATE

Create a reusable error message component that can later display backend/API errors.

Do not connect it to a real API yet.

RESPONSIVENESS

The application must work properly on:

Desktop

Laptop

Tablet

Mobile

On mobile:

Sidebar should become a mobile navigation

Cards should stack

Task controls should remain usable

Modals should fit the viewport

No horizontal overflow

COMPONENT ARCHITECTURE

Organize the React frontend cleanly.

Suggested structure:

src/
components/
Navbar.jsx
Sidebar.jsx
TaskCard.jsx
TaskList.jsx
TaskForm.jsx
DateSelector.jsx
SearchBar.jsx
FilterBar.jsx
SummaryCard.jsx
LoadingState.jsx
ErrorMessage.jsx
ConfirmDialog.jsx

pages/
Dashboard.jsx

services/
taskService.js

data/
mockTasks.js

App.jsx

Keep components reusable and avoid putting the entire application inside one component.

API-READY ARCHITECTURE

Even though we are using mock data now, structure the code so the mock data layer can later be replaced by API calls.

Create a task service layer with placeholder functions conceptually corresponding to:

getTasks()
getTaskById()
createTask()
updateTask()
deleteTask()

Do not connect these functions to a real backend yet.

Later they will communicate with our Node/Express endpoints:

GET /api/tasks
GET /api/tasks/:id
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

Date filtering will later use:

GET /api/tasks?date=YYYY-MM-DD

CODE QUALITY

Use:

Clear component names

Reusable components

Clean state management

Meaningful variable names

No unnecessary duplication

No hardcoded UI logic where avoidable

Comments only where useful

Keep the project easy for a beginner developer to understand and modify.

FINAL REQUIREMENT

Generate the complete frontend UI and React structure now using mock/local data.

The result should look like a polished real-world productivity application.

Again:

FRONTEND ONLY.

No Supabase.
No database.
No authentication.
No backend.
No external API.

We will connect this frontend later to our own Node.js + Express + MySQL backend.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/914abd36-55ad-4356-b09c-b85d0dbe8045).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
