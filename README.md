# EV Fleet Manager - The Motorbike Station (Da Nang)

## 🛵 Overview
**EV Fleet Manager** is a specialized Zalo Mini App prototype designed for **The Motorbike Station**, a rental operator in Da Nang, Vietnam. It provides a real-time command center for managing a dedicated fleet of **VinFast Electric Scooters** (Evo 200 Lite & Feliz Lite).

This prototype was developed for a **Vibe Coding Hackathon** in April 2026.

## 🚀 The Problem & Solution

### The Problem:
Traditional fleet management in Vietnam often relies on manual spreadsheets, physical ID collateral (which is risky/illegal), and a lack of real-time visibility into vehicle health and battery levels. For a modern EV fleet like **The Motorbike Station**, managers need to know exactly:
1.  **Inventory Status:** Which bikes are available, dispatched, or in maintenance?
2.  **Telemetry:** Where are the bikes moving, and is the battery dangerously low?
3.  **Infrastructure:** Where is the nearest **V-Green Charging Station** for low-battery units?
4.  **Digital Settlement:** How much should the customer be charged based on specific model tiers?

### The Solution:
**EV Fleet Manager** provides a "Single Pane of Glass" for the fleet manager to oversee the entire Da Nang operation:
-   **VinFast-Exclusive Telemetry:** Mocked real-time GPS and State of Charge (SoC) tracking.
-   **Digital Dispatch Flow:** Forces a pre-rental safety check (Brakes, Tires, Sanitation) before a bike is released.
-   **Infrastructure Integration:** A dedicated map layer for the **V-Green Charging/Swap Network**.
-   **Dynamic Pricing Engine:** Automatic calculation of rental costs for the Evo 200 Lite (150k/day) and Feliz Lite (165k/day).

## 🛠 Features
-   **Interactive Map:** Visualizes the fleet across Da Nang with battery status pins.
-   **Fleet Health Check:** Mandatory check-out list for dispatch.
-   **Live Monitoring:** Dynamic simulation of GPS movement and battery drain during active rides.
-   **Settlement Invoices:** Professional digital invoices for rental returns.
-   **V-Green Toggle:** See available charging slots nearby to optimize fleet uptime.

## 🏗 Technology Stack
-   **Frontend:** React (Vite) + Zalo Mini App SDK + ZaUI.
-   **State Management:** Jotai (for real-time telemetry synchronization).
-   **Styling:** Tailwind CSS (Optimized for ZMP's 10MB limit).
-   **Data Layer:** Client-side Mock Engine for high-fidelity VinFast B2B telemetry simulation.

## 📈 Pricing Tiers (The Motorbike Station)
-   **VinFast Evo 200 Lite:** 150,000 VND / Day (1,800,000 VND / 30 Days).
-   **VinFast Feliz Lite:** 165,000 VND / Day (1,980,000 VND / 30 Days).

## 🧑‍💻 Development
1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start** the dev server:
    ```bash
    zmp start
    ```
3.  **Open** `localhost:3000` or scan the QR code in the ZMP console.

---
*Created for the Vibe Coding Hackathon - 2026.*

---

## Support

If this helped you, a ⭐ on the repo helps others find it - and sponsoring
keeps it maintained and fixed.

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/GetOutOfThatGarden)

Free and open source either way - thank you.
