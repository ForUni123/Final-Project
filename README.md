# Smart Task Management System with Priority-Based Scheduling

A bachelor final project prototype that helps users create tasks, automatically prioritize them, and generate an optimized daily plan using a clear priority-based scheduling algorithm.

## Problem Statement

Many users store tasks but still struggle to decide what to do first. Manual planning often ignores deadline urgency, overdue tasks, estimated duration, current status, and the amount of time available today. This system solves that problem by calculating a score for each active task and recommending a realistic schedule.

## Features

- Firebase Authentication: register, login, logout, and protected dashboard routes
- User-specific Firestore storage at `users/{userId}/tasks/{taskId}`
- Task CRUD: create, edit, delete, complete, and mark as in progress
- Task fields: title, description, priority, deadline, duration, category, status, timestamps, and calculated score
- Dashboard with total, completed, pending, overdue, recommended tasks, and productivity statistics
- Smart Priority List sorted by scheduling score
- Today's Plan generator using available time and greedy task selection
- Views for all tasks, smart priority, today's plan, completed tasks, and overdue tasks
- Search, priority filter, category filter, status filter, deadline sorting, and score sorting
- Evaluation page with algorithm explanation, complexity analysis, test cases, and performance test demo
- About Project page for academic defense
- Vitest unit tests for the scheduling algorithm

## Tech Stack

- Frontend: React + TypeScript
- Styling: Tailwind CSS
- Backend and database: Firebase
- Authentication: Firebase Auth
- Database: Cloud Firestore
- Build tool: Vite
- Testing: Vitest

## Scheduling Algorithm

The algorithm is implemented in `src/utils/scheduling.ts`.

Each active task receives a score:

```text
Task Score = Priority Weight + Deadline Urgency + Duration Factor + Status Factor
```

Priority weight:

- High = 30
- Medium = 20
- Low = 10

Deadline urgency:

- Overdue = 50
- Due today = 40
- Due tomorrow = 30
- Due within 3 days = 20
- Due within 7 days = 10
- Later = 5

Duration factor:

- Under 30 minutes = +10
- 30 to 120 minutes = +5
- Above 120 minutes = +0

Status factor:

- Completed tasks are excluded from active scheduling
- In progress tasks receive +10

Today's Plan uses greedy selection:

1. Calculate scores for active tasks.
2. Sort tasks by score descending.
3. Add a task if it fits into the remaining available time.
4. Skip the task if it does not fit.
5. Return selected tasks, skipped tasks, total planned duration, and remaining time.

## Complexity Analysis

- Calculating scores: `O(n)`
- Sorting tasks: `O(n log n)`
- Generating daily plan: `O(n log n)`, dominated by sorting

## Installation

```bash
npm install
```

## Firebase Setup

1. Create a Firebase project at the Firebase Console.
2. Enable Authentication and choose Email/Password provider.
3. Create a Cloud Firestore database.
4. Copy `.env.example` to `.env`.
5. Fill in your Firebase web app values:

```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Recommended Firestore rules for this prototype:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/tasks/{taskId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Run the Project

```bash
npm run dev
```

Then open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## Run Tests

```bash
npm run test
```

The tests verify:

- High priority task gets a higher score than low priority
- Overdue task gets an urgency bonus
- Completed task is excluded from active scheduling
- Today's plan does not exceed available time
- Tasks are sorted by score correctly

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  components/
    layout/
    tasks/
    dashboard/
    ui/
  pages/
    Login.tsx
    Register.tsx
    Dashboard.tsx
    Tasks.tsx
    SmartSchedule.tsx
    TodayPlan.tsx
    Evaluation.tsx
    About.tsx
  hooks/
    useAuth.tsx
    useTasks.ts
  utils/
    scheduling.ts
    dateUtils.ts
    performanceTest.ts
  types/
    task.ts
    user.ts
  firebase/
    config.ts
  App.tsx
  main.tsx
```

## Academic Project Description

This project demonstrates a full-stack task management prototype with authentication, database persistence, algorithmic scheduling, and measurable evaluation. It is designed for an undergraduate computing final project because it combines practical software engineering with an explainable algorithm and testing evidence.

## Future Improvements

- Custom scoring weights selected by the user
- Recurring tasks
- Offline support
- Calendar export
- More advanced optimization algorithms
- Additional analytics and trend charts
