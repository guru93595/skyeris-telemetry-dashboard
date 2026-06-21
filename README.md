# Skyeris Aero Tech - Real-Time Telemetry Dashboard

## 1. Project Overview
This repository contains a real-time data dashboard designed for the Skyeris Aero Tech pre-interview assignment. The application consists of a Python-based backend that programmatically generates a continuous stream of live mock telemetry data, and a TypeScript-based frontend that renders this data instantly without requiring page refreshes.

## 2. Architecture & Tech Stack
* **Backend:** Python, FastAPI, Uvicorn
* **Frontend:** React, Vite, TypeScript, Recharts
* **Real-time Transport:** WebSockets

## 3. Design Decisions
* **Genuine Real-Time Transport (WebSockets):** To satisfy the strict requirement that data must be genuinely real-time and not rely on fixed-interval polling, WebSockets were chosen. This maintains an open, bidirectional connection with minimal overhead, allowing the backend to instantly push telemetry updates to the frontend.
* **Mock Data Generation:** The backend utilizes asynchronous background tasks to generate randomized telemetry metrics (e.g., Engine RPM, Temperature, Altitude) at regular intervals. This ensures the data stream begins automatically when the server starts without any manual triggers.
* **Frontend State Management:** The React frontend uses dedicated hooks to manage the incoming WebSocket stream, ensuring that the three KPI cards and the two dynamic charts update efficiently without causing performance bottlenecks or unnecessary DOM re-renders.

## 4. Local Setup & Installation

### Prerequisites
* Python 3.9+
* Node.js v18+

### Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows: venv\Scripts\activate
   # On Mac/Linux: source venv/bin/activate
   Install the required dependencies:

Bash
pip install fastapi uvicorn websockets
Start the backend server:

Bash
uvicorn main:app --reload
The server will start on http://localhost:8000 and automatically begin broadcasting data.

Frontend Setup
Open a new terminal and navigate to the frontend directory.

Install the dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
The application will be accessible at the localhost URL provided by Vite.

5. Deliverables Checklist
[x] Backend generates a continuous stream of data at a regular interval.

[x] Stream is exposed over a real-time transport (WebSockets).

[x] Serves multiple data series simultaneously.

[x] Requires no manual triggering.

[x] Frontend connects to the stream and receives data in real-time.

[x] Renders at least two different chart types.

[x] Displays at least three live KPI cards.

[x] No page refresh required for updates.

[x] Clean and readable layout.