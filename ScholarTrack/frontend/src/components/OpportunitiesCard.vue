
<script setup lang="ts">
import type { Opportunity } from '../types'


defineProps<{
  opportunity: Opportunity
}>()

const emit = defineEmits<{
  viewDetails: [id: string]
}>()
</script>

<template>
  <article
    class="opportunity-card"
    role="link"
    tabindex="0"
    :aria-label="`View details for ${opportunity.title}`"
    @click="emit('viewDetails', opportunity.id)"
    @keydown.enter="emit('viewDetails', opportunity.id)"
    @keydown.space.prevent="emit('viewDetails', opportunity.id)"
  >
    <img
      :src="opportunity.imageUrl"
      :alt="opportunity.title"
      class="opportunity-image"
    />

    <div class="card-content">
      <span class="category">{{ opportunity.category }}</span>

      <h2>{{ opportunity.title }}</h2>

      <p class="provider">{{ opportunity.provider }}</p>

      <p class="description">
        {{
          opportunity.description
            .trim()
            .split(/\s+/)
            .slice(0, 50)
            .join(' ')
        }}{{ opportunity.description.trim().split(/\s+/).length > 50 ? '...' : '' }}
      </p>

      <div class="card-meta">
        <span>{{ opportunity.country }}</span>
        <span>Deadline: {{ opportunity.deadline }}</span>
      </div>

      <strong class="funding">{{ opportunity.funding }}</strong>

      <span class="view-hint">
        View opportunity details →
      </span>
    </div>
  </article>
</template>

<style scoped>
.opportunity-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid #dbe5f5;
  border-radius: 14px;
  background: white;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.opportunity-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(21, 58, 138, 0.12);
}

.opportunity-card:focus-visible {
  outline: 3px solid #2878ff;
  outline-offset: 3px;
}

.opportunity-image {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
  object-position: center top;
  flex-shrink: 0;
}

.card-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 18px;
}

.category {
  align-self: flex-start;
  padding: 5px 10px;
  border-radius: 20px;
  background: #e8efff;
  color: #153a8a;
  font-size: 12px;
  font-weight: 600;
}

h2 {
  margin: 12px 0 6px;
  color: #153a8a;
  font-size: 19px;
  line-height: 1.4;
}

.provider {
  margin-bottom: 10px;
  color: #64748b;
  font-size: 14px;
}

.description {
  min-height: 100px;
  margin-bottom: 12px;
  color: #475569;
  font-size: 14px;
  line-height: 1.6;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  margin: 12px 0;
  color: #64748b;
  font-size: 12px;
}

.funding {
  margin-top: 4px;
  color: #153a8a;
  font-size: 14px;
}

.view-hint {
  margin-top: auto;
  padding-top: 18px;
  color: #2878ff;
  font-size: 14px;
  font-weight: 600;
}
</style>
