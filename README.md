# Life Planner – Smart Task Management App

Life Planner is a mobile productivity application built with **React Native**, **Expo**, and **TypeScript**. It is designed to help users organise tasks and plan activities across daily, weekly, and monthly views.

## Screenshots

## Screenshots

<p align="center">
  <img src="todo-management.webp" alt="Todo Management" width="230" />
  <img src="weekly-planner.webp" alt="Weekly Planner" width="230" />
</p>

<p align="center">
  <img src="monthly-calendar.webp" alt="Monthly Calendar" width="230" />
  <img src="special-days.webp" alt="Special Days" width="230" />
</p>

## Features

### Task Management
- Create and view tasks.
- Mark tasks as active or completed.
- Filter tasks by **All**, **Active**, and **Completed**.
- Delete tasks.
- View total, active, and completed task counts.

### Weekly Planner
- View the days of the current week (Monday to Sunday).
- Add tasks to individual days, with an optional time.
- Mark weekly tasks as completed.
- Delete tasks with a confirmation prompt.

### Monthly Calendar
- Navigate between months.
- Select dates to manage special-day entries.
- Mark dates as holidays, birthdays, reminders, meetings, or deadlines.
- View and remove saved special-day entries.

### Authentication and API Integration
- Login and registration screens.
- Connects to a separate REST API for authentication and to-do operations.
- Uses JWT Bearer tokens for authenticated API requests.

## Technology Stack

| Area | Technologies |
|---|---|
| Mobile application | React Native, Expo SDK 54 |
| Programming language | TypeScript |
| Navigation | React Navigation 7 – Bottom Tabs |
| API communication | Axios |
| Local storage | AsyncStorage |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | REST API, JWT Bearer tokens |
| Icons | Expo Vector Icons |

## Application Structure

```text
life-planner-mobile/
├── App.tsx
├── app.json
├── package.json
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── screens/
│   │   ├── AuthScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── TodosScreen.tsx
│   │   ├── WeeklyScreen.tsx
│   │   └── MonthlyScreen.tsx
│   └── services/
│       └── api.ts
├── components/
└── assets/
```

## Getting Started

### Prerequisites
- Node.js and npm
- Expo Go on a compatible device, or an Android emulator
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sewmijayamali-star/life-planner-mobile.git
cd life-planner-mobile
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the Expo development server

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `a` to open the app in an Android emulator.

## Backend Integration

The mobile application communicates with a separately maintained Node.js and Express.js backend. The backend uses MongoDB Atlas and exposes REST API endpoints for authentication and task operations.

The Axios service currently contains a configured API base URL in `src/services/api.ts`. The backend was previously deployed on **Railway**, but that deployment is currently **paused**. Therefore, the live API may not be available at the moment.

To run the application against a working backend, update the API base URL in `src/services/api.ts` to the address of your running backend.

The mobile app uses JWT Bearer tokens for authenticated requests.

## Data Handling and Current Scope

- To-do operations use the connected backend API.
- Monthly special-day entries are stored locally on the device using AsyncStorage.
- Weekly planner tasks are currently maintained in screen state; persistent storage for weekly plans is not implemented in the inspected app code.
- The Home screen's progress figures are static placeholders in the current implementation.
- The backend is maintained separately from this mobile application repository.

## Author

**Sewmini Samarasinghe**

- GitHub: [@sewmijayamali-star](https://github.com/sewmijayamali-star)
- Repository: [life-planner-mobile](https://github.com/sewmijayamali-star/life-planner-mobile)
