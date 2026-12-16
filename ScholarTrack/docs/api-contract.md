# ScholarTrack API Contract

## 1. Resources and Fields

### User

| Field | Type | Rules |
|---|---|---|
| id | string (UUID) | Required, generated |
| fullName | string | Required |
| email | string | Required, unique |
| password | string | Required for registration, minimum 8 characters, hashed |
| role | enum | `STUDENT` or `ADMIN` |

### Opportunity

| Field | Type | Rules |
|---|---|---|
| id | string (UUID) | Required, generated |
| title | string | Required |
| provider | string | Required |
| category | enum | `SCHOLARSHIP`, `COMPETITION`, `FELLOWSHIP`, `INTERNSHIP`, `RESEARCH` |
| country | string | Required |
| description | string | Required |
| funding | string | Required |
| fundingType | enum | `FULLY_FUNDED`, `PARTIALLY_FUNDED`, `AWARD` |
| deadline | date | Required, valid date |
| studyLevel | string[] | Required |
| fieldOfStudy | string[] | Required |
| imageUrl | string | Required |
| eligibility | string[] | Required |
| benefits | string[] | Required |
| createdAt | date | Generated automatically |

### Application

| Field | Type | Rules |
|---|---|---|
| id | string (UUID) | Required, generated |
| userId | string (UUID) | Required, references User |
| opportunityId | string (UUID) | Required, references Opportunity |
| motivation | string | Optional, maximum 2,000 characters |
| status | enum | `DRAFT`, `SUBMITTED`, `UNDER_REVIEW`, `ACCEPTED`, `REJECTED` |
| submittedAt | date/null | Generated when submitted; null for drafts |

A user can apply for a particular opportunity only once.

### SavedOpportunity

| Field | Type | Rules |
|---|---|---|
| id | string (UUID) | Required, generated |
| userId | string (UUID) | Required, references User |
| opportunityId | string (UUID) | Required, references Opportunity |
| savedAt | date | Generated automatically |

A user can save the same opportunity only once.

---

## 2. API Endpoints

### 2.1 Authentication (Planned)

These endpoints are part of the API design but have not yet been implemented.

| Method | Path | Request Body | Planned Success |
|---|---|---|---|
| POST | `/auth/register` | fullName, email, password | 201 |
| POST | `/auth/login` | email, password | 200 |
| GET | `/auth/me` | None | 200 |

### 2.2 Users (Planned)

These endpoints are part of the API design but have not yet been implemented.

| Method | Path | Request Body | Planned Success |
|---|---|---|---|
| GET | `/users` | None | 200 |
| GET | `/users/:id` | None | 200 |
| PUT | `/users/me` | fullName, email | 200 |

### 2.3 Opportunities (Implemented)

| Method | Path | Request Body / Query | Success | Errors |
|---|---|---|---|---|
| GET | `/opportunities` | Optional query: category, country, search | 200 | None |
| GET | `/opportunities/:id` | None | 200 | 404 |
| POST | `/opportunities` | Opportunity fields | 201 | 400 |
| PUT | `/opportunities/:id` | Optional Opportunity fields | 200 | 400, 404 |
| DELETE | `/opportunities/:id` | None | 200 | 404 |

**Opportunity search and filtering examples:**

- `GET /opportunities?category=SCHOLARSHIP`
- `GET /opportunities?country=Japan`
- `GET /opportunities?search=MEXT`
- `GET /opportunities?category=SCHOLARSHIP&country=Japan`

The search parameter searches opportunity titles, providers, and descriptions.

### 2.4 Applications (Implemented)

| Method | Path | Request Body | Success | Errors |
|---|---|---|---|---|
| GET | `/applications` | None | 200 | None |
| GET | `/applications/:id` | None | 200 | 404 |
| POST | `/applications` | userId, opportunityId, motivation (optional) | 201 | 400, 404, 409 |
| PUT | `/applications/:id` | motivation, status (optional) | 200 | 400, 404 |
| DELETE | `/applications/:id` | None | 200 | 404 |

**Application rules:**

- Each application must reference an existing user and opportunity.
- A user cannot apply for the same opportunity more than once.
- Duplicate applications return `409 Conflict`.
- New applications are currently created with status `SUBMITTED` and a generated `submittedAt` timestamp.
- The update endpoint allows changes to motivation and status.

### 2.5 Saved Opportunities (Implemented)

| Method | Path | Request Body | Success | Errors |
|---|---|---|---|---|
| GET | `/saved-opportunities` | None | 200 | None |
| POST | `/saved-opportunities` | userId, opportunityId | 201 | 400, 404, 409 |
| DELETE | `/saved-opportunities/:id` | None | 200 | 404 |

**Saved opportunity rules:**

- Each saved opportunity must reference an existing user and opportunity.
- A user cannot save the same opportunity more than once.
- Duplicate saved opportunities return `409 Conflict`.

---

## 3. Authentication and Authorization

### Authentication Rules (Planned)

- Register and login endpoints are public.
- Public registration creates Student accounts only.
- Admin accounts are created through a protected process.
- Login returns an authentication token.
- Protected endpoints require JWT authentication.
- Passwords must be hashed before storing in the database.
- Students cannot assign themselves the admin role.

### Authorization Rules (Planned)

| Endpoint / Feature | Access |
|---|---|
| Register | Public; creates Student account |
| Login | Public |
| Browse opportunities | Public |
| View opportunity details | Public |
| Manage opportunities | Admin |
| View all users | Admin |
| View own profile | Student / Admin |
| Submit applications | Student |
| View own applications | Student |
| View all applications | Admin |
| Review applications | Admin |
| Save opportunities | Student |
| Remove own saved opportunities | Student |

**Implementation note:** Authentication and authorization have not yet been implemented. Current application and saved opportunity endpoints receive `userId` from the request body rather than obtaining it from an authenticated user.

---

## 4. Database Relationships

The database contains four main entities:

1. User
2. Opportunity
3. Application
4. SavedOpportunity

### Relationships

- User 1:N Application
- Opportunity 1:N Application
- User 1:N SavedOpportunity
- Opportunity 1:N SavedOpportunity

### Relationship Rules

- One user can submit multiple applications.
- One opportunity can receive multiple applications.
- One user can save multiple opportunities.
- One opportunity can be saved by multiple users.
- A user cannot save the same opportunity more than once.
- A user cannot apply for the same opportunity more than once.
- Each application belongs to one user and one opportunity.
- Each saved opportunity belongs to one user and one opportunity.

### Database Constraints

- User email must be unique.
- The combination of `userId` and `opportunityId` must be unique in Application.
- The combination of `userId` and `opportunityId` must be unique in SavedOpportunity.
- Application and SavedOpportunity records reference existing users and opportunities through foreign keys.

---

## 5. HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource successfully created |
| 204 | Resource successfully deleted without response body |
| 400 | Bad request or validation error |
| 401 | Unauthorized; authentication required |
| 403 | Forbidden; insufficient permission |
| 404 | Requested resource not found |
| 409 | Conflict or duplicate resource |

### Current Implementation Notes

- Opportunity DELETE currently returns `200` with the deleted resource.
- Application DELETE currently returns `200` with the deleted resource.
- Saved Opportunity DELETE currently returns `200` with the deleted resource.
- `204` is documented as a possible HTTP status but is not currently used by these DELETE endpoints.

### Error Response Format

Errors return a JSON response containing an error message and status code.

Example:

```json
{
  "message": "Opportunity with ID invalid-id not found",
  "error": "Not Found",
  "statusCode": 404
}
```

---

## 6. Data Validation

The API uses NestJS `ValidationPipe` with the following configuration:

- `whitelist`: Removes properties that are not defined in DTOs.
- `forbidNonWhitelisted`: Rejects requests containing unexpected properties.
- `transform`: Transforms incoming payloads into their expected types.

### Validation Rules

- Required fields must not be empty.
- Email addresses must use a valid email format.
- Passwords must contain at least 8 characters when registration is implemented.
- Opportunity categories and funding types must use valid enum values.
- Dates must use valid date formats.
- Array fields must contain valid string values.
- IDs must reference existing resources when creating related records.
- Application motivation is optional and has a maximum length of 2,000 characters.
- Application and saved opportunity duplicates are not allowed.
- Update requests may include only the fields that need to be changed.

---

## 7. Implementation Status

| Feature | Status |
|---|---|
| PostgreSQL database setup | Implemented |
| Prisma schema and models | Implemented |
| Database migrations | Implemented |
| Database seed data | Implemented |
| Opportunities CRUD | Implemented |
| Opportunity search and filtering | Implemented |
| Applications CRUD | Implemented |
| Application duplicate prevention | Implemented |
| Application database transaction | Implemented |
| Saved Opportunities API | Implemented |
| Saved Opportunity duplicate prevention | Implemented |
| Authentication | Planned |
| User management API | Planned |
| JWT authorization | Planned |

This contract describes the current implemented backend and identifies features planned for future development.