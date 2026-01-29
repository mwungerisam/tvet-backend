# Student Course Registration System (TVET Level 4)

## Project Overview
This is a backend system designed for a TVET training center to manage student registrations, course listings, and enrollments using Node.js, Express, and MySQL.

## Task 1: System Analysis
### Functional Requirements
* **Student Management**: Register new students and retrieve student lists.
* **Course Management**: Add new courses and view available courses.
* **Enrollment**: Link students to specific courses and view enrollment records.

### Non-Functional Requirements
* **Security**: Uses SQL parameterization to prevent SQL injection.
* **Performance**: Lightweight Express server for fast API responses.
* **Scalability**: Relational database design (normalization) for data integrity.

## Task 2: Database Design (ERD Description)
The system uses a relational database named `tvet_system` with three main tables:
1. **Students**: Stores personal info (ID, Name, Email).
2. **Courses**: Stores course details (ID, Name, Code).
3. **Enrollments**: A junction table linking Students and Courses (Many-to-Many).



## Task 5: System Explanation & Data Flow
### How it Works
The system follows a **Three-Tier Architecture**:
1. **Client**: A tool like Postman sends HTTP requests (GET/POST).
2. **Server (Node.js/Express)**: Receives the request, processes the logic, and communicates with the database.
3. **Database (MySQL)**: Stores and retrieves the persistent data.

### Data Flow Example
When a student registers:
`Client Request (JSON)` -> `Express Route (/students)` -> `SQL Query (INSERT)` -> `MySQL DB` -> `Success Response`

## Setup Instructions
1. Clone the repository.
2. Run `npm install`.
3. Import the database schema (see `database.sql`).
4. Start the server with `npm start`.
