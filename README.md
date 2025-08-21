QZtics is a full-stack application consisting of a Spring Boot backend and an Angular frontend.
The project is designed to provide a clean, scalable architecture that separates server-side logic (backend) from user interface (frontend).

Technologies Used

Backend:
Java 17+
Spring Boot
Maven
Spring Security (for authentication and authorization)

Frontend:
Angular 15+
TypeScript
TailwindCSS (for styling)
Version Control:
Git + GitHub
Backend (Spring Boot)
Built with Java using the Spring Boot framework, which simplifies creating production-ready applications.

Handles core business logic, data processing, and API endpoints.

Uses Maven for building and dependency management.

Implements security features, such as authentication and authorization, likely with Spring Security.

Organizes code into well-defined layers (controllers, services, repositories, models) for maintainability.

Runs as a standalone server, typically accessible on http://localhost:8080.

Frontend (Angular)
Developed using Angular, a popular framework for building responsive and interactive web interfaces.

Uses TypeScript for robust typing and maintainable code.

Includes styling with TailwindCSS for a consistent and modern design.

Communicates with the backend through HTTP calls to fetch and send data.

Runs on a local development server, usually on http://localhost:4200.

Organized into components, modules, and services, facilitating scalability.

Overall Flow
Users interact with the frontend UI.

The frontend communicates with the backend via REST API.

The backend processes requests, accesses databases or other services, and sends responses.

Frontend updates the UI dynamically based on backend data or user actions.

Advantages
Clear separation between UI and business logic.

Easier maintenance and scalability.

Ability to develop frontend and backend independently.

Use of modern, widely adopted technologies.
