# ScholarTrack Backend API

ScholarTrack is a scholarship and opportunity management system. This backend provides REST API endpoints for managing opportunities, student applications, and saved opportunities.

## Tech Stack

- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Validation:** class-validator and class-transformer

## Project Structure

```text
backend/api/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   ├── seed.ts
│   ├── prisma.module.ts
│   └── prisma.service.ts
├── generated/
│   └── prisma/
├── src/
│   ├── opportunities/
│   ├── applications/
│   ├── saved-opportunities/
│   ├── app.module.ts
│   └── main.ts
├── prisma.config.ts
├── .env
├── .env.example
└── package.json
```

## Requirements

Make sure you have installed:

- Node.js
- npm
- PostgreSQL

## Installation

Clone the project and navigate to the backend directory:

```bash
cd backend/api
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the `backend/api/` directory.

Configure your PostgreSQL connection:

```env
DATABASE_URL="postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5433/scholartrack"
```

Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with your PostgreSQL credentials.

**Important:** Never commit your `.env` file to Git. Use `.env.example` to document the required environment variables.

## Database Setup

Make sure PostgreSQL is running and the `scholartrack` database exists before running Prisma commands.

The database connection is configured through `DATABASE_URL` in the `.env` file.

### 1. Create the database

Create a PostgreSQL database named:

```text
scholartrack
```

### 2. Generate Prisma Client

```bash
npx prisma generate
```

This generates the Prisma Client used by the backend to communicate with PostgreSQL.

### 3. Run database migrations

```bash
npx prisma migrate dev
```

This creates or updates database tables based on `prisma/schema.prisma`.

### 4. Seed the database

```bash
npx prisma db seed
```

This inserts sample users, opportunities, applications, and saved opportunities into the database.

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The API runs at:

```text
http://localhost:3000
```

Other available commands:

```bash
# Build the application
npm run build

# Start the application
npm run start

# Start in production mode
npm run start:prod
```

## API Endpoints

### Opportunities

| Method | Endpoint | Description |
|---|---|---|
| GET | `/opportunities` | Get all opportunities |
| GET | `/opportunities/:id` | Get an opportunity by ID |
| POST | `/opportunities` | Create an opportunity |
| PUT | `/opportunities/:id` | Update an opportunity |
| DELETE | `/opportunities/:id` | Delete an opportunity |

Supported query parameters:

- `category` – Filter by opportunity category.
- `country` – Filter by country.
- `search` – Search by title, provider, or description.

Examples:

```text
GET /opportunities?country=Japan
GET /opportunities?category=SCHOLARSHIP
GET /opportunities?search=MEXT
```

### Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | `/applications` | Get all applications |
| GET | `/applications/:id` | Get an application by ID |
| POST | `/applications` | Create an application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |

Applications are associated with users and opportunities. Duplicate applications for the same user and opportunity are rejected.

New applications are created with the `DRAFT` status. When a student submits an application, its status changes to `SUBMITTED` and the submission timestamp is recorded.

### Saved Opportunities

| Method | Endpoint | Description |
|---|---|---|
| GET | `/saved-opportunities` | Get all saved opportunities |
| POST | `/saved-opportunities` | Save an opportunity |
| DELETE | `/saved-opportunities/:id` | Remove a saved opportunity |

A user cannot save the same opportunity more than once.

## Database Models

The database contains four related entities:

- **User:** Stores student and administrator information.
- **Opportunity:** Stores scholarship, competition, fellowship, internship, and research opportunities.
- **Application:** Connects a user to an opportunity they apply for.
- **SavedOpportunity:** Connects a user to an opportunity they save.

Prisma manages the relationships, constraints, and database operations.

## Validation and Error Handling

The application uses NestJS `ValidationPipe` with:

- `whitelist`: Removes properties that are not defined in DTOs.
- `forbidNonWhitelisted`: Rejects requests containing unexpected properties.
- `transform`: Transforms incoming payloads into their expected types.

The API also handles errors such as:

- `400 Bad Request` – Invalid request data.
- `404 Not Found` – Requested resource does not exist.
- `409 Conflict` – Duplicate application or saved opportunity.

## Database Consistency

Database operations use Prisma to maintain data consistency.

Transactions should be used when multiple related database writes must succeed or fail together. This ensures that either all operations are committed or all are rolled back.

## Testing

Run the available tests:

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Notes

- The backend uses PostgreSQL through Prisma.
- Database migrations are stored in `prisma/migrations/`.
- Sample data is maintained in `prisma/seed.ts`.
- Authentication and user-management endpoints are not yet implemented.

## License

This project is developed for the Internet Programming course at the Institute of Technology of Cambodia.