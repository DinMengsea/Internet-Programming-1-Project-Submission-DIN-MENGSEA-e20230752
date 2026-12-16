
<script setup lang="ts">
import type { Opportunity } from '../types'
import OpportunityCard from './OpportunitiesCard.vue'

defineProps<{
  opportunities: Opportunity[]
}>()

const emit = defineEmits<{
  viewDetails: [id: string]
}>()
</script>

<template>
  <div v-if="opportunities.length" class="opportunity-grid">
    <OpportunityCard
      v-for="opportunity in opportunities"
      :key="opportunity.id"
      :opportunity="opportunity"
      @view-details="emit('viewDetails', $event)"
    />
  </div>

  <div v-else class="empty-message">
    <h3>No opportunities found</h3>
    <p>Try changing your search or filters.</p>
  </div>
</template>

<style scoped>
.opportunity-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}

.empty-message {
  padding: 40px 20px;
  text-align: center;
  color: #64748b;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
}

.empty-message h3 {
  margin-bottom: 8px;
  color: #153a8a;
  font-size: 18px;
}

.empty-message p {
  font-size: 14px;
}

@media (max-width: 900px) {
  .opportunity-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .opportunity-grid {
    grid-template-columns: 1fr;
  }
}
</style>
