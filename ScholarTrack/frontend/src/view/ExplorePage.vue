
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'

import { useAuthStore } from '../stores/auth'
import { useOpportunityStore } from '../stores/opportunity'
import OpportunityGrid from '../components/OpportunitiesGrid.vue'
import Navbar from '../components/Navbar.vue'

const router = useRouter()

// Authentication and role
const authStore = useAuthStore()

// Opportunity store
const opportunityStore = useOpportunityStore()

const {
  opportunities,
  loading,
  error,
} = storeToRefs(opportunityStore)

// Search and filtering
const searchQuery = ref('')
const selectedCategory = ref('All')
const selectedCountry = ref('All')

const categories = computed(() => [
  'All',
  ...new Set(opportunities.value.map(item => item.category)),
])

const countries = computed(() => [
  'All',
  ...new Set(opportunities.value.map(item => item.country)),
])

// Filter opportunities
const filteredOpportunities = computed(() => {
  return opportunities.value.filter(opportunity => {
    const query = searchQuery.value.toLowerCase().trim()

    const matchesSearch =
      opportunity.title.toLowerCase().includes(query) ||
      opportunity.provider.toLowerCase().includes(query) ||
      opportunity.description.toLowerCase().includes(query)

    const matchesCategory =
      selectedCategory.value === 'All' ||
      opportunity.category === selectedCategory.value

    const matchesCountry =
      selectedCountry.value === 'All' ||
      opportunity.country === selectedCountry.value

    return matchesSearch && matchesCategory && matchesCountry
  })
})

// Navigate to create opportunity page
function goToCreateOpportunity() {
  if (!authStore.isAdmin) return

  router.push('/opportunities/new')
}

// Navigate to opportunity detail
function handleViewDetails(id: string) {
  router.push(`/opportunities/${id}`)
}

// Fetch opportunities
onMounted(() => {
  opportunityStore.fetchOpportunities()
})
</script>

<template>
  <div class="explore-layout">

    <!-- Shared Navigation -->
    <Navbar />

    <main class="explore-page">

      <!-- Page heading -->
      <section class="explore-header">
        <div class="heading-content">
          <span class="eyebrow">DISCOVER YOUR FUTURE</span>

          <h1>Explore Opportunities</h1>

          <p>
            Discover scholarships, internships, and competitions
            that help you achieve your goals.
          </p>
        </div>

        <!-- Only Admin can see this button -->
        <button
          v-if="authStore.isAdmin"
          class="add-opportunity-btn"
          @click="goToCreateOpportunity"
        >
          <span class="plus-icon">+</span>
          Add Opportunity
        </button>
      </section>

      <!-- Search and filters -->
      <section class="filter-section">

        <div class="search-box">
          <span class="search-icon">⌕</span>

          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search opportunities..."
          />
        </div>

        <select v-model="selectedCategory">
          <option
            v-for="category in categories"
            :key="category"
            :value="category"
          >
            {{ category === 'All' ? 'All Categories' : category }}
          </option>
        </select>

        <select v-model="selectedCountry">
          <option
            v-for="country in countries"
            :key="country"
            :value="country"
          >
            {{ country === 'All' ? 'All Countries' : country }}
          </option>
        </select>

      </section>

      <!-- Results information -->
      <section class="results-header">
        <div>
          <h2>Available Opportunities</h2>

          <p>
            Showing {{ filteredOpportunities.length }}
            opportunities
          </p>
        </div>
      </section>

      <!-- Loading -->
      <div v-if="loading" class="state-message">
        <div class="loader"></div>
        <p>Loading opportunities...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="state-message error-state">
        <h3>Something went wrong</h3>
        <p>{{ error }}</p>

        <button @click="opportunityStore.fetchOpportunities()">
          Try Again
        </button>
      </div>

      <!-- Opportunity cards -->
      <OpportunityGrid
        v-else
        :opportunities="filteredOpportunities"
        @view-details="handleViewDetails"
      />

    </main>
  </div>
</template>

<style scoped>
.explore-layout {
  min-height: 100vh;
  background: #F5F5EF;
}

.explore-page {
  max-width: 1440px;
  margin: 0 auto;
  padding: 45px 6%;
}

/* Heading */
.explore-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 35px;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 12px;
  color: #2563eb;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.heading-content h1 {
  margin: 0 0 12px;
  color: #172554;
  font-size: clamp(27px, 4vw, 36px);
  font-weight: 800;
  letter-spacing: -1px;
}

.heading-content p {
  max-width: 600px;
  margin: 0;
  color: #64748b;
  font-size: 15px;
  line-height: 1.7;
}

/* Add opportunity button */
.add-opportunity-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 13px 19px;
  white-space: nowrap;
  border: none;
  border-radius: 11px;
  background: linear-gradient(135deg, #2563eb, #4f46e5);
  color: white;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(37, 99, 235, 0.2);
  transition: all 0.2s ease;
}

.add-opportunity-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.3);
}

.plus-icon {
  font-size: 22px;
  line-height: 1;
}

/* Search and filters */
.filter-section {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 35px;
  padding: 18px;
  background: white;
  border: 1px solid #e8edf5;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(15, 23, 42, 0.03);
}

.search-box {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  min-width: 180px;
  padding: 0 12px;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
}

.search-icon {
  color: #64748b;
  font-size: 24px;
}

.search-box input {
  width: 100%;
  height: 43px;
  border: none;
  outline: none;
  color: #172554;
  font-size: 14px;
}

.filter-section select {
  min-width: 150px;
  height: 45px;
  padding: 0 12px;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  background: white;
  color: #334155;
  outline: none;
  cursor: pointer;
}

/* Results */
.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
}

.results-header h2 {
  margin: 0 0 6px;
  color: #172554;
  font-size: 21px;
  font-weight: 750;
}

.results-header p {
  margin: 0;
  color: #64748b;
  font-size: 13px;
}

/* Loading */
.state-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 70px 20px;
  color: #64748b;
  text-align: center;
}

.loader {
  width: 35px;
  height: 35px;
  border: 3px solid #dbeafe;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Error */
.error-state h3 {
  color: #dc2626;
}

.error-state button {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 750px) {
  .explore-page {
    padding: 30px 5%;
  }

  .explore-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .filter-section {
    align-items: stretch;
    flex-direction: column;
  }

  .filter-section select {
    width: 100%;
  }
}
</style>
