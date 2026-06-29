# PetKeeper Platform

A comprehensive, multi-role web platform designed to connect **Pet Owners** with qualified **Pet Keepers**. The system provides seamless interfaces for booking management, real-time communication, database administration and review systems.

The project is structured into three dedicated software applications sharing a unified relational database architecture, managed via Java Servlets, dynamic JavaScript frontends, and RESTful web services.

---

## Project Architecture

The system is separated into three decoupled web applications, each serving a specific user ecosystem:

1. **`PetOwner` Web Application**: Tailored for users seeking pet care services. Allows searching for available sitters, sending booking requests, managing registered pets, tracking care history, and reviewing keepers.
2. **`PetKeeper` Web Application**: Designed for pet care professionals. Features schedule management, booking acceptance workflows, availability toggles, message management, and an embedded ChatGPT helper for care advice.
3. **`Administrator` Application**: A control center for platform moderators to review ecosystem statistics, manage system configuration, onboard/offboard users (owners/keepers), audit system reviews, and initialize or clean the database environment.

---

## Key Features

### For Pet Owners
* **Pet Profile Management**: Register and manage information regarding multiple pets (breed, age, special needs).
* **Smart Sitter Discovery**: Dynamically filters and shows available keepers matching required dates, locations, and care preferences.
* **Booking Lifecycles**: Initiate booking requests (`RequestBook`) and close out active care status (`FinishBook`).
* **Trust & Feedback**: Submit verified reviews and score ratings for keepers post-service (`SubmitReview`).

### For Pet Keepers
* **Availability Management**: Live scheduling updates and custom criteria settings.
* **Booking Workflows**: Live actions to accept, reject, or update ongoing booking statuses (`ChangeStatus`).
* **AI Care Assistant**: Integrated ChatGPT endpoint (`ChatGPT` servlet) to provide immediate advice or answer questions on complex pet behaviors/emergencies.

### For Administrators
* **Ecosystem Oversight**: Fetch and display exhaustive reporting data on platform metrics (`GetAdmin`, `GetBookings`, `GetPetOwner`, `GetPetKeeper`).
* **Database Tools**: Safe endpoints for system initializations and automated resets (`InitDB`, `DeleteDB`).
* **User Audits**: Direct interfaces to delete abusive accounts or fraudulent postings (`DeleteUser`).

### Core Platform Functionality
* **Real-time Messaging**: Multi-client data transmission using WebSocket APIs for synchronous communication.
* **Dynamic JSON Data Transfer**: Full REST-like integration converting Java database models to client-side structures via custom `JSON_Converter` logic.

---

## Technology Stack & Tools Used

### Backend Environment
* **Core Language**: Java 8+ / EE (Servlets, Context Listeners, Filters)
* **Application Servers**: Apache Tomcat / GlassFish compatibility
* **Real-Time Communication**: Jetty WebSocket APIs (`websocket-api`, `websocket-server`, `websocket-client`)
* **AI Integration**: OpenAI API via custom HTTPS Java Servlet (`ChatGPT.java`)

### Database Layer
* **RDBMS**: MySQL / Apache Derby (via Java Database Connectivity - JDBC)
* **Data Access Objects (DAOs)**: Modular database tables (`EditPetsTable`, `EditBookingsTable`, `EditPetOwnersTable`, `EditPetKeepersTable`, `EditReviewsTable`, `EditMessagesTable`).

### Frontend Environment
* **Markup & Styling**: HTML5, Semantic CSS3 (`css2.css`, custom layouts)
* **Client-Side Scripting**: Native Vanilla JavaScript (`js2.js`) managing asynchronous fetch operations (`AJAX`), dynamic DOM modifications, and interactive maps/forms.

---

## Installation & Deployment

### Prerequisites
* **Java Development Kit (JDK) 8 or higher**
* **Apache Tomcat (v9.x recommended) or any Java EE compliant web container**
* **MySQL Server or Apache Derby database instance**