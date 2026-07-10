# Sentinel Core - Frontend

This frontend uses a reactive dashboard that centralizes infrastructure monitoring. It provides realtime visibility into asset health, dynamic network node distribution, and automated system alert tracking.

## Dashboard Preview

| Dashboard                    | Network Node Distribution           | Active System Alerts                      |
| :------------------------------------ | :---------------------------------- | :---------------------------------------- |
| ![Dashboard](./assets/dashboard2.png) | ![Bar Chart](./assets/barchart.png) | ![System Alert](./assets/systemalert.png) |

*> Note: If the barchart.png screenshot is not displaying properly in the preview table above, please navigate directly to the `assets` folder and click on barchart.png to view it.*

## Frontend Features

- **Reactive Monitoring:** Tracks live device states with automatic UI synchronization.
- **Dynamic Visualization:** Interactive network node distribution charts for infrastructure health analysis.
- **Incident Response UI:** Real time alert notifications that reflect backend status changes immediately.
- **Lifecycle Management:** Dedicated interface for managing asset status (Active/Inactive) with instant state feedback.

## Tech Stack

- **Framework:** React.js for component based architecture.
- **Language:** TypeScript for type safe data handling and robust interfaces.
- **State Management:** Custom React hooks for asynchronous API polling and data synchronization.
- **Styling:** Modular CSS and responsive design patterns for a seamless dashboard experience.

---

## Code Architecture Showcase

This repository is maintained strictly as a frontend code portfolio to demonstrate implementation patterns for modern React/TypeScript dashboard systems.

Key architectural implementations to look for in the source files:

- **TypeScript Core Interfaces:** Found in the component definitions to strictly type asset tracking data and system alert schemas.
- **Data Polling Patterns:** Custom `useEffect` and state hooks configured to handle asynchronous JSON payloads seamlessly.
- **Responsive Modular UI:** Layout design utilizing grid and flex systems to ensure data density remains readable across varying display layouts.
