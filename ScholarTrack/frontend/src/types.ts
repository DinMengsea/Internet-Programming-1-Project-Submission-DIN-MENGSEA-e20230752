
export type OpportunityCategory =
  | 'Scholarship'
  | 'Competition'
  | 'Fellowship'
  | 'Internship'
  | 'Research'

export type ApplicationStatus =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Accepted'
  | 'Rejected'

export type FundingType =
  | 'Fully Funded'
  | 'Partially Funded'
  | 'Award'
  

export interface Opportunity {
  id: string
  title: string
  provider: string
  category: OpportunityCategory
  country: string
  description: string
  funding: string
  fundingType: FundingType
  deadline: string
  studyLevel: string[]
  fieldOfStudy: string[]
  imageUrl: string
  eligibility: string[]
  benefits: string[]
}

export interface Application {
  id: string
  userId: string

  
  opportunityId: string
  motivation?: string
  status: ApplicationStatus
  submittedAt: string | null
}

export type UserRole = 'student' | 'admin'


export interface User {
  id: string
  fullName: string
  email: string
  role: UserRole
}

export interface SavedOpportunity {
  id: string
  userId: string
  opportunityId: string
  savedAt: string
}

export interface CategoryFilter {
  label: string
  value: OpportunityCategory | 'All'
}
