
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import { get, put } from '../api/http'
import { useAuthStore } from '../stores/auth'

type BackendStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'ACCEPTED'
  | 'REJECTED'

interface ApplicationRecord {
  id: string
  userId: string
  opportunityId: string
  motivation?: string
  status: BackendStatus
  submittedAt: string | null
  user: {
    id: string
    fullName: string
    email: string
  }
  opportunity: {
    id: string
    title: string
    provider: string
    country: string
  }
}

type FilterStatus =
  | 'All'
  | 'DRAFT'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'ACCEPTED'
  | 'REJECTED'

const router = useRouter()
const authStore = useAuthStore()

const applications = ref<ApplicationRecord[]>([])
const loading = ref(true)
const error = ref('')
const searchQuery = ref('')
const selectedFilter = ref<FilterStatus>('All')
const selectedApplication = ref<ApplicationRecord | null>(null)
const updatingId = ref('')

const filters: { label: string; value: FilterStatus }[] = [
  { label: 'All applications', value: 'All' },
  { label: 'Draft', value: 'DRAFT' },
  { label: 'Submitted', value: 'SUBMITTED' },
  { label: 'Under Review', value: 'UNDER_REVIEW' },
  { label: 'Accepted', value: 'ACCEPTED' },
  { label: 'Rejected', value: 'REJECTED' },
]

const filteredApplications = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return applications.value.filter(application => {
    const matchesSearch =
      !query ||
      application.user?.fullName?.toLowerCase().includes(query) ||
      application.user?.email?.toLowerCase().includes(query) ||
      application.opportunity?.title?.toLowerCase().includes(query)

    const matchesStatus =
      selectedFilter.value === 'All' ||
      application.status === selectedFilter.value

    return matchesSearch && matchesStatus
  })
})

const submittedCount = computed(
  () => applications.value.filter(a => a.status === 'SUBMITTED').length,
)

const pendingCount = computed(
  () => applications.value.filter(
    a => a.status === 'SUBMITTED' || a.status === 'UNDER_REVIEW',
  ).length,
)

const acceptedCount = computed(
  () => applications.value.filter(a => a.status === 'ACCEPTED').length,
)

function displayStatus(status: BackendStatus): string {
  const labels: Record<BackendStatus, string> = {
    DRAFT: 'Draft',
    SUBMITTED: 'Submitted',
    UNDER_REVIEW: 'Under Review',
    ACCEPTED: 'Accepted',
    REJECTED: 'Rejected',
  }

  return labels[status] ?? status
}

function formatDate(date: string | null): string {
  if (!date) return 'Not submitted'

  return new Date(date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

async function fetchApplications() {
  loading.value = true
  error.value = ''

  try {
    applications.value = await get<ApplicationRecord[]>('/applications')
  } catch (err) {
    console.error('Unable to load applications:', err)
    error.value = 'Unable to load applications. Please try again.'
  } finally {
    loading.value = false
  }
}

async function updateStatus(
  application: ApplicationRecord,
  newStatus: BackendStatus,
) {
  if (application.status === newStatus) return

  updatingId.value = application.id
  error.value = ''

  try {
    const updated = await put<ApplicationRecord>(
      `/applications/${encodeURIComponent(application.id)}`,
      { status: newStatus },
    )

    const index = applications.value.findIndex(
      item => item.id === application.id,
    )

    if (index !== -1) {
    const current = applications.value[index]

    if (current) {
        applications.value[index] = {
        ...current,
        ...updated,
        user: current.user,
        opportunity: current.opportunity,
        }
    }
    }

    if (selectedApplication.value?.id === application.id) {
      selectedApplication.value = applications.value[index] ?? null
    }
  } catch (err) {
    console.error('Unable to update application:', err)
    error.value = 'Could not update the application status. Please try again.'
  } finally {
    updatingId.value = ''
  }
}

function closeDetails() {
  selectedApplication.value = null
}

onMounted(() => {
  if (!authStore.isAdmin) {
    router.replace('/')
    return
  }

  fetchApplications()
})
</script>

<template>
  <div class="admin-page">
    <Navbar />

    <main class="admin-container">
      <div class="page-heading">
        <div>
          <span class="eyebrow">ADMINISTRATION</span>
          <h1>Student Applications</h1>
          <p>Review, track, and manage scholarship applications.</p>
        </div>

        <button class="refresh-button" @click="fetchApplications">
          ↻ Refresh
        </button>
      </div>

      <!-- Statistics -->
      <section class="stats-grid">
        <article class="stat-card">
          <span class="stat-icon teal">▤</span>
          <div>
            <p>Total Applications</p>
            <h2>{{ applications.length }}</h2>
          </div>
        </article>

        <article class="stat-card">
          <span class="stat-icon orange">◷</span>
          <div>
            <p>Submitted</p>
            <h2>{{ submittedCount }}</h2>
          </div>
        </article>

        <article class="stat-card">
          <span class="stat-icon blue">◎</span>
          <div>
            <p>Pending Review</p>
            <h2>{{ pendingCount }}</h2>
          </div>
        </article>

        <article class="stat-card">
          <span class="stat-icon green">✓</span>
          <div>
            <p>Accepted</p>
            <h2>{{ acceptedCount }}</h2>
          </div>
        </article>
      </section>

      <!-- Applications -->
      <section class="applications-panel">
        <div class="panel-heading">
          <div>
            <h2>All Applications</h2>
            <p>View and manage student submissions.</p>
          </div>
          <span class="result-count">
            {{ filteredApplications.length }} results
          </span>
        </div>

        <div class="toolbar">
          <div class="search-box">
            <span>⌕</span>
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search student or opportunity..."
            />
          </div>

          <select v-model="selectedFilter" class="filter-select">
            <option
              v-for="filter in filters"
              :key="filter.value"
              :value="filter.value"
            >
              {{ filter.label }}
            </option>
          </select>
        </div>

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <div v-if="loading" class="empty-state">
          Loading applications...
        </div>

        <div v-else-if="filteredApplications.length === 0" class="empty-state">
          <div class="empty-icon">▤</div>
          <h3>No applications found</h3>
          <p>Try changing your search or status filter.</p>
        </div>

        <div v-else class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>OPPORTUNITY</th>
                <th>SUBMITTED DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="application in filteredApplications"
                :key="application.id"
              >
                <td>
                  <div class="student-cell">
                    <span class="avatar">
                      {{ application.user?.fullName?.charAt(0).toUpperCase() || '?' }}
                    </span>
                    <div>
                      <strong>{{ application.user?.fullName || 'Unknown student' }}</strong>
                      <small>{{ application.user?.email }}</small>
                    </div>
                  </div>
                </td>

                <td>
                  <div class="opportunity-cell">
                    <strong>{{ application.opportunity?.title || 'Unknown opportunity' }}</strong>
                    <small>{{ application.opportunity?.provider }}</small>
                  </div>
                </td>

                <td>{{ formatDate(application.submittedAt) }}</td>

                <td>
                  <span
                    class="status-badge"
                    :class="application.status.toLowerCase().replace('_', '-')"
                  >
                    {{ displayStatus(application.status) }}
                  </span>
                </td>

                <td>
                  <button
                    class="view-button"
                    @click="selectedApplication = application"
                  >
                    View details →
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <!-- Application detail modal -->
    <div
      v-if="selectedApplication"
      class="modal-overlay"
      @click.self="closeDetails"
    >
      <section class="detail-modal">
        <div class="modal-heading">
          <div>
            <span class="eyebrow">APPLICATION DETAILS</span>
            <h2>Student Submission</h2>
          </div>
          <button class="close-button" @click="closeDetails">×</button>
        </div>

        <div class="detail-section">
          <h3>Student Information</h3>
          <p><strong>Name:</strong> {{ selectedApplication.user?.fullName }}</p>
          <p><strong>Email:</strong> {{ selectedApplication.user?.email }}</p>
        </div>

        <div class="detail-section">
          <h3>Opportunity Information</h3>
          <p><strong>Opportunity:</strong> {{ selectedApplication.opportunity?.title }}</p>
          <p><strong>Provider:</strong> {{ selectedApplication.opportunity?.provider }}</p>
          <p><strong>Country:</strong> {{ selectedApplication.opportunity?.country }}</p>
          <p><strong>Submitted:</strong> {{ formatDate(selectedApplication.submittedAt) }}</p>
        </div>

        <div class="detail-section">
          <h3>Motivation Statement</h3>
          <p class="motivation-text">
            {{ selectedApplication.motivation || 'No motivation statement provided.' }}
          </p>
        </div>

        <div class="detail-section">
          <h3>Update Application Status</h3>
          <select
            :value="selectedApplication.status"
            :disabled="updatingId === selectedApplication.id"
            class="status-select"
            @change="updateStatus(
              selectedApplication,
              ($event.target as HTMLSelectElement).value as BackendStatus
            )"
          >
            <option value="DRAFT">Draft</option>
            <option value="SUBMITTED">Submitted</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <small v-if="updatingId === selectedApplication.id">
            Updating status...
          </small>
        </div>

        <button class="done-button" @click="closeDetails">Done</button>
      </section>
    </div>
  </div>
</template>

<style scoped>
.admin-page {
  min-height: 100vh;
  background: #f5f5ef;
  color: #263536;
}

.admin-container {
  width: min(1400px, 92%);
  margin: 0 auto;
  padding: 48px 0 80px;
}

.page-heading,
.panel-heading,
.modal-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.eyebrow {
  color: #176b68;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.page-heading h1 {
  margin: 10px 0;
  font-size: clamp(28px, 4vw, 38px);
}

.page-heading p,
.panel-heading p {
  margin: 0;
  color: #77817e;
  font-size: 14px;
}

.refresh-button,
.view-button,
.done-button {
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
}

.refresh-button {
  padding: 12px 18px;
  background: #176b68;
  color: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin: 34px 0;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 23px;
  background: white;
  border: 1px solid #e9eae3;
  border-radius: 13px;
}

.stat-icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  font-size: 22px;
}

.teal { background: #e2f1ed; color: #176b68; }
.orange { background: #fff0df; color: #c17b31; }
.blue { background: #e9effc; color: #5579bb; }
.green { background: #e5f3e9; color: #328454; }

.stat-card p {
  margin: 0 0 7px;
  color: #78817e;
  font-size: 12px;
}

.stat-card h2 {
  margin: 0;
  font-size: 27px;
}

.applications-panel {
  overflow: hidden;
  background: white;
  border: 1px solid #e9eae3;
  border-radius: 14px;
}

.panel-heading {
  padding: 25px 26px;
}

.panel-heading h2 {
  margin: 0 0 7px;
  font-size: 20px;
}

.result-count {
  color: #176b68;
  font-size: 13px;
  font-weight: 700;
}

.toolbar {
  display: flex;
  gap: 14px;
  padding: 0 26px 22px;
}

.search-box {
  display: flex;
  align-items: center;
  flex: 1;
  gap: 10px;
  padding: 0 14px;
  border: 1px solid #e3e6e0;
  border-radius: 8px;
}

.search-box span {
  color: #71807b;
  font-size: 23px;
}

.search-box input {
  width: 100%;
  height: 43px;
  border: 0;
  outline: none;
  font: inherit;
}

.filter-select,
.status-select {
  min-width: 175px;
  padding: 11px 13px;
  border: 1px solid #e3e6e0;
  border-radius: 8px;
  background: white;
  color: #263536;
  font: inherit;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

thead {
  background: #f8f9f6;
}

th {
  padding: 15px 20px;
  color: #89918e;
  font-size: 10px;
  letter-spacing: 1px;
  white-space: nowrap;
}

td {
  padding: 17px 20px;
  border-top: 1px solid #edf0eb;
  font-size: 13px;
  white-space: nowrap;
}

.student-cell {
  display: flex;
  align-items: center;
  gap: 11px;
}

.avatar {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #e2f1ed;
  color: #176b68;
  font-weight: 800;
}

.student-cell strong,
.opportunity-cell strong {
  display: block;
  margin-bottom: 5px;
}

.student-cell small,
.opportunity-cell small {
  color: #89918e;
  font-size: 11px;
}

.status-badge {
  display: inline-block;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

.status-badge.draft { background: #f0f1ee; color: #69736e; }
.status-badge.submitted { background: #e6f0ff; color: #426fae; }
.status-badge.under-review { background: #fff0df; color: #ad712c; }
.status-badge.accepted { background: #e5f3e9; color: #328454; }
.status-badge.rejected { background: #fce9e7; color: #bd5148; }

.view-button {
  padding: 8px 11px;
  background: #e8f2ef;
  color: #176b68;
  font-size: 12px;
}

.empty-state {
  padding: 65px 20px;
  text-align: center;
  color: #78817e;
}

.empty-state h3 {
  margin-bottom: 8px;
  color: #263536;
}

.empty-icon {
  font-size: 35px;
  color: #176b68;
}

.error-message {
  margin: 0 26px 18px;
  padding: 12px;
  border-radius: 8px;
  background: #fce9e7;
  color: #a43f38;
  font-size: 13px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(25, 39, 38, 0.55);
}

.detail-modal {
  width: min(620px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  padding: 28px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.modal-heading h2 {
  margin: 8px 0 0;
}

.close-button {
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: #f0f2ee;
  font-size: 23px;
  cursor: pointer;
}

.detail-section {
  padding: 20px 0;
  border-bottom: 1px solid #edf0eb;
}

.detail-section h3 {
  margin: 0 0 13px;
  font-size: 14px;
}

.detail-section p {
  margin: 8px 0;
  color: #64716e;
  font-size: 13px;
  line-height: 1.7;
}

.motivation-text {
  padding: 13px;
  border-radius: 8px;
  background: #f7f8f4;
  white-space: pre-wrap;
}

.status-select {
  width: 100%;
}

.detail-section small {
  display: block;
  margin-top: 8px;
  color: #176b68;
}

.done-button {
  width: 100%;
  margin-top: 20px;
  padding: 13px;
  background: #176b68;
  color: white;
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .admin-container {
    padding-top: 30px;
  }

  .page-heading {
    align-items: flex-start;
  }

  .stats-grid {
    gap: 10px;
  }

  .stat-card {
    padding: 14px;
  }

  .toolbar {
    flex-direction: column;
  }

  .filter-select {
    width: 100%;
  }

  .panel-heading {
    padding: 20px;
  }
}
</style>
