# School Management

The project is split into two independently runnable applications:

- `backend/` — Java 21 / Spring Boot API, Maven build, PostgreSQL configuration, and Dockerfile.
- `frontend/` — Next.js web application.

## Run locally

Start the backend in one terminal:

```sh
cd backend
cp .env.example .env
# Configure PostgreSQL and secrets in .env, then:
./mvnw spring-boot:run
```

Start the frontend in another terminal:

```sh
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. The frontend proxies `/api/*` to `http://localhost:8080` by default. Set `BACKEND_URL` when the API uses a different address.

For backend details and deployment, see [backend/README.md](backend/README.md). For frontend details, see [frontend/README.md](frontend/README.md).
