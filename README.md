# TaskFlow — Full-Stack Task Manager

A clean, production-minded Task Manager built as a portfolio exercise to demonstrate
layered backend architecture, RESTful API design, and a modern React frontend.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 (functional components + hooks), Vite, Axios |
| **Backend** | Spring Boot 3.2, Spring Web, Spring Data JPA, Spring Validation |
| **Database** | H2 (in-memory, auto-configured) |
| **Language** | Java 17 · JavaScript ES2022 |
| **Build** | Maven 3.8+ · npm 9+ |

---

## Project Structure

```
TaskManager/
├── backend/                              # Spring Boot (Maven)
│   ├── pom.xml
│   └── src/main/java/com/taskmanager/
│       ├── TaskManagerApplication.java   # Entry point
│       ├── controller/
│       │   └── TaskController.java       # REST endpoints
│       ├── service/
│       │   └── TaskService.java          # Business logic
│       ├── repository/
│       │   └── TaskRepository.java       # JPA repository
│       ├── entity/
│       │   └── Task.java                 # JPA entity
│       ├── dto/
│       │   └── TaskRequest.java          # Create / Update DTOs
│       └── exception/
│           ├── TaskNotFoundException.java
│           └── GlobalExceptionHandler.java
│
└── frontend/                             # React + Vite
    ├── index.html
    └── src/
        ├── App.jsx                       # Root component
        ├── index.css                     # Global styles
        ├── main.jsx                      # Vite entry point
        ├── services/
        │   └── api.js                    # Axios instance + helpers
        ├── hooks/
        │   └── useTasks.js               # Custom hook (state + API)
        └── components/
            ├── VantaBackground.jsx       # Animated background
            ├── TaskForm.jsx              # Add-task form
            ├── TaskItem.jsx              # Single task row
            ├── TaskList.jsx              # Filtered list
            ├── FilterBar.jsx             # All/Pending/Completed tabs
            └── Spinner.jsx               # Loading indicator
```

---

## Prerequisites

| Requirement | Version | Check |
|---|---|---|
| JDK | 17 or higher | `java -version` |
| Maven | 3.8 or higher | `mvn -version` |
| Node.js | 18 or higher | `node -version` |
| npm | 9 or higher | `npm -version` |

---

## Setup & Running

### 1 — Clone the repository

```bash
git clone <your-repo-url>
cd TaskManager
```

### 2 — Start the backend

```bash
cd backend
mvn spring-boot:run
```

Wait for the log line:

```
Started TaskManagerApplication in X.XXX seconds
```

The API is now live at **`http://localhost:8080`**.

### 3 — Start the frontend

Open a **new terminal**:

```bash
cd frontend
npm install      # first time only
npm run dev
```

Open **`http://localhost:5173`** in your browser.

> **Both servers must run simultaneously.** The frontend calls the backend at `localhost:8080`.

---

## API Reference

Base URL: `http://localhost:8080`

### Endpoints

| Method | Path | Description | Status |
|---|---|---|---|
| `GET` | `/tasks` | Fetch all tasks (newest first) | `200 OK` |
| `POST` | `/tasks` | Create a new task | `201 Created` |
| `PATCH` | `/tasks/{id}` | Update title and/or completed status | `200 OK` |
| `DELETE` | `/tasks/{id}` | Delete a task | `204 No Content` |

### Request / Response examples

**POST `/tasks`**
```json
// Request body
{ "title": "Buy groceries" }

// Response — 201 Created
{
  "id": 1,
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2026-04-11T01:37:03"
}
```

**PATCH `/tasks/1`** — toggle completion
```json
// Request body (both fields optional — send either or both)
{ "completed": true }

// Response — 200 OK
{
  "id": 1,
  "title": "Buy groceries",
  "completed": true,
  "createdAt": "2026-04-11T01:37:03"
}
```

**PATCH `/tasks/1`** — rename task
```json
{ "title": "Buy groceries and milk" }
```

**Error shape** (400 / 404 / 500)
```json
{
  "status": 404,
  "error": "Not Found",
  "message": "Task not found with id: 99"
}
```

### H2 Console (optional)

Browse the live database at **`http://localhost:8080/h2-console`**:

| Field | Value |
|---|---|
| JDBC URL | `jdbc:h2:mem:taskdb` |
| Username | `sa` |
| Password | *(leave blank)* |

---

## Features

### Frontend
- Add tasks with client-side validation (empty title blocked)
- Toggle completion status with animated checkbox
- Inline title editing — double-click or press the edit icon
- Delete tasks
- Filter by **All / Pending / Completed** with live counts
- Completion progress bar in the hero section
- Loading spinner and error banner when the backend is unreachable
- Formatted creation timestamp on each task
- Animated Vanta CELLS background (Three.js via CDN)
- Glassmorphism UI — fully responsive down to 375 px

### Backend
- Layered architecture: Controller → Service → Repository
- Bean Validation (`@NotBlank`) enforced at request time
- Partial PATCH updates — send only the fields you want to change
- Global exception handler (`@RestControllerAdvice`)
- Correct HTTP status codes throughout
- CORS pre-configured for the Vite dev server (`localhost:5173`)

---

## Running Tests

```bash
cd backend
mvn test
```

The `TaskManagerApplicationTests` smoke test verifies the Spring context
loads without errors. All application beans are wired and the H2 schema
is created correctly before the test completes.

---

## Assumptions

1. **Single-user, no authentication.**
   The spec did not mention user accounts, so all tasks belong to a shared "global" list. Adding auth (JWT + Spring Security) is a well-understood extension that would slot into the existing layered structure without requiring a redesign.

2. **In-memory H2 database.**
   Data is intentionally ephemeral — it resets on every backend restart. For a real deployment this would be swapped for PostgreSQL or MySQL by changing three lines in `application.properties` and adding the driver dependency to `pom.xml`.

3. **PATCH is a true partial update.**
   The `PATCH /tasks/{id}` endpoint accepts `completed`, `title`, or both in the same request body. Either field is optional.

4. **Sorting is done in the service layer.**
   Tasks are sorted newest-first in Java (`List.stream().sorted(...)`). At scale, a database-level sort or `Pageable` would be implemented.

5. **Double Validation.**
   Client-side checks improve UX, while the backend re-validates using `@NotBlank` to ensure API integrity.

---

## Trade-offs

| Decision | Trade-off accepted |
|---|---|
| H2 in-memory DB | Simplicity over persistence across restarts |
| No Spring Security | Faster to stand up; auth is a known future addition |
| Service-layer sort | Slightly less efficient than DB ordering at scale |
| Vanta.js via CDN | Avoids bundling a large library; requires internet on first load |
| `useTasks` hook | All state in one hook — simple for this scope |

---

## Future Roadmap

- **Pagination / infinite scroll** for large task lists.
- **Optimistic UI updates** for an even snappier feel.
- **Drag-and-drop reordering** of tasks.
- **Docker Compose** for one-command deployment.

---

## Author

Built as a full-stack coding exercise · April 2026

