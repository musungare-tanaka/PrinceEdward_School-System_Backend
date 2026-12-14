# Prince Edward School frontend

Next.js school website and staff workspace for the Spring Boot school management API. The home page is a public landing page for Prince Edward School; the staff portal link opens the sign-in and admissions workspace.

## Run locally

Start the API from the sibling `backend/` directory on `http://localhost:8080`, then run:

```sh
npm install
npm run dev
```

The frontend and backend run as separate processes. In another terminal, use `cd backend && ./mvnw spring-boot:run` from the project root (or `./mvnw spring-boot:run` from `backend/`).

Open `http://localhost:3000`. The Next.js rewrite proxies `/api/*` to the backend, so browser requests stay same-origin. To use a different API address, set `BACKEND_URL` before starting Next.js (for example `BACKEND_URL=http://localhost:8081 npm run dev`).

Sign in with an administrator or other active staff account provisioned by the backend. Admission creation is available to ADMIN and RECEPTIONIST. Review actions are available to ADMIN and HEADMASTER, as enforced by the API.
