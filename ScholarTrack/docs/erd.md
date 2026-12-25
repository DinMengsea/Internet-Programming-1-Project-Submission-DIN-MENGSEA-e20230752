
# ScholarTrack Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ APPLICATION : submits
    OPPORTUNITY ||--o{ APPLICATION : receives

    USER ||--o{ SAVED_OPPORTUNITY : saves
    OPPORTUNITY ||--o{ SAVED_OPPORTUNITY : is_saved_in

    USER {
        UUID id PK
        String fullName
        String email UK
        String password
        UserRole role
        DateTime createdAt
    }

    OPPORTUNITY {
        UUID id PK
        String title
        String provider
        OpportunityCategory category
        String country
        String description
        String funding
        FundingType fundingType
        DateTime deadline
        String[] studyLevel
        String[] fieldOfStudy
        String imageUrl
        String[] eligibility
        String[] benefits
        DateTime createdAt
    }

    APPLICATION {
        UUID id PK
        UUID userId FK
        UUID opportunityId FK
        String motivation
        ApplicationStatus status
        DateTime submittedAt
    }

    SAVED_OPPORTUNITY {
        UUID id PK
        UUID userId FK
        UUID opportunityId FK
        DateTime savedAt
    }
```
