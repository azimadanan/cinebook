# CineBook - Project Report

## Project Overview

**CineBook** is a movie booking web application demonstrating software design principles through Design Patterns and Behavioral Construction Designs.

---

## Group Project 2: Design Patterns

### 1. Factory Method Pattern (Creational)

**Purpose:** Create different ticket types (Adult, Child, Senior, Student) without exposing instantiation logic.

| Component | File                                                 |
| --------- | ---------------------------------------------------- |
| Factory   | `js/patterns/TicketFactory.js`                       |
| Products  | `js/patterns/AdultTicket.js`, `ChildTicket.js`, etc. |

**Justification:** Enables adding new ticket types without modifying existing code.

### 2. Observer Pattern (Behavioral)

**Purpose:** Automatically update multiple UI components when seat selection changes.

| Component | File                            |
| --------- | ------------------------------- |
| Subject   | `js/patterns/BookingManager.js` |
| Observers | `js/patterns/observers/*.js`    |

**Justification:** Decouples UI updates from business logic.

---

## Group Project 3: Construction Designs

### 1. Flow-Based Design

**File:** `js/behavioral/BookingFlow.js`  
**Operation:** Booking confirmation process  
**Cyclomatic Complexity:** V(G) = 2 + 1 = **3** (Low risk)

### 2. State-Based Design

**File:** `js/behavioral/BookingState.js`  
**States:** IDLE → SELECTING_SEATS → AWAITING_PAYMENT → CONFIRMED / CANCELLED

### 3. Table-Based Design

**File:** `js/behavioral/PricingController.js`  
**Purpose:** Replace complex if-else pricing logic with lookup tables.

---

## Database

**Type:** MySQL 8.0  
**Scripts:**

- `database/CineBook_MySQL_Schema.sql` - Creates 13 tables
- `database/CineBook_MySQL_SampleData.sql` - Populates test data

---

## Quick Start

1. Run database scripts in MySQL Workbench
2. Open `CineBook.sln` in Visual Studio
3. Press F5 to run
