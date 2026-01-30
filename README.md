# 🎬 CineBook - Professional Movie Booking System

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![MySQL](https://img.shields.io/badge/database-MySQL-blue)](https://www.mysql.com/)

**CineBook** is a professional full-stack movie booking system built with Node.js, Express, and MySQL. It demonstrates advanced software engineering principles including **Design Patterns** (Factory Method, Observer) and **Behavioral Construction Designs** (State, Flow, Table-based logic).

---

## 🌟 Key Features

- **Dynamic Movie Catalog**: Real-time listing fetched from a MySQL database.
- **Interactive Seat Selection**: Professional seat grid with real-time availability and category-based pricing.
- **Design Pattern Implementation**: Showcasing industry-standard patterns like **Factory Method** and **Observer**.
- **Responsive Design**: A seamless experience across desktop and mobile devices.
- **User Authentication**: Secure signup and login flow for movie enthusiasts.
- **Booking Management**: Comprehensive flow from movie selection to ticket generation.

---

## 🏗️ Architectural Excellence

This project was developed with a focus on clean code and design patterns:

### 🎨 Design Patterns (Group Project 2)

1.  **Factory Method Pattern**: Dynamically instantiates different ticket types (`Adult`, `Child`, `Student`) based on selection, ensuring specialized logic for each.
    - _Implementation_: `js/patterns/TicketFactory.js`
2.  **Observer Pattern**: Implements a subscription model where UI components (Total Price, Seat Map, Ticket Counter) automatically update when the booking state changes.
    - _Implementation_: `js/patterns/BookingManager.js`

### ⚙️ Construction Designs (Group Project 3)

1.  **Flow-Based Design**: Handles the multi-step booking confirmation process using a strictly defined activity flow.
2.  **State-Based Design**: Manages the lifecycle of a booking (Idle → Selecting → Confirmed).
3.  **Table-Based Design**: Implements complex pricing rules via logical lookup tables.

---

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Google Fonts
- **Backend**: Node.js, Express.js
- **Database**: MySQL 8.0
- **Design Tools**: UML, Enterprise Architect

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MySQL Server](https://www.mysql.com/downloads/) installed

### 1. Database Configuration

1.  Open your MySQL client (e.g., MySQL Workbench).
2.  Import the schema: Execute `database/CineBook_MySQL_Schema.sql`.
3.  Import sample data: Execute `database/CineBook_MySQL_SampleData.sql`.
4.  (Optional) Update the database credentials in `server.js` (lines 23-28).

### 2. Installation & Execution

1.  Clone the repository:
    ```bash
    git clone https://github.com/azimadanan/cinebook.git
    cd cinebook
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm start
    ```
4.  Visit: `http://localhost:3001/home.html`

---

## 📂 Project Structure

```text
CineBook/
├── database/                       # MySQL scripts for structure and data
├── js/
│   ├── patterns/                   # Design Pattern implementations
│   └── behavioral/                 # Construction design logic
├── assets/                         # Media assets and images
├── server.js                       # Express API server
├── package.json                    # Project metadata and dependencies
└── *.html                          # Frontend pages
```

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Azim Adanan** - _Initial Work_

---

_Developed with ❤️ as part of the Software Engineering Curriculum._
