
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { Opportunity } from '../types'
import { createOpportunity } from '../api/opportunities'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// Form fields
const title = ref('')
const provider = ref('')
const category = ref('Scholarship')
const country = ref('')
const description = ref('')
const funding = ref('')
const fundingType = ref('Fully Funded')
const deadline = ref('')
const studyLevel = ref('')
const fieldOfStudy = ref('')
const eligibility = ref('')
const benefits = ref('')

// Image
const imageUrl = ref('')
const imageInput = ref<HTMLInputElement | null>(null)

// Form status
const submitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// Check admin permission
const isAdmin = computed(() => authStore.isAdmin)

// Check required fields
const canSubmit = computed(() => Boolean(
  title.value.trim() &&
  provider.value.trim() &&
  category.value &&
  country.value.trim() &&
  description.value.trim() &&
  funding.value.trim() &&
  fundingType.value &&
  deadline.value &&
  imageUrl.value
))

// Convert comma/newline-separated text into arrays
function toArray(value: string): string[] {
  return value
    .split(/[\n,]/)
    .map(item => item.trim())
    .filter(Boolean)
}

// Compress image to fit JSON Server's request limit
async function compressImage(file: File): Promise<string> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      const img = new Image()

      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('Invalid image file'))

      img.src = reader.result as string
    }

    reader.onerror = () => reject(new Error('Could not read image'))
    reader.readAsDataURL(file)
  })

  const maxDataUrlLength = 60 * 1024

  for (const maxWidth of [600, 500, 400, 300, 250]) {
    const scale = Math.min(1, maxWidth / image.width)

    const canvas = document.createElement('canvas')
    canvas.width = Math.round(image.width * scale)
    canvas.height = Math.round(image.height * scale)

    const context = canvas.getContext('2d')

    if (!context) {
      throw new Error('Could not process image')
    }

    context.drawImage(
      image,
      0,
      0,
      canvas.width,
      canvas.height,
    )

    for (const quality of [0.6, 0.45, 0.3, 0.2]) {
      const compressed = canvas.toDataURL('image/jpeg', quality)

      if (compressed.length <= maxDataUrlLength) {
        return compressed
      }
    }
  }

  throw new Error(
    'Image is too large to compress. Please choose a smaller image.',
  )
}

// Upload image
async function handleImageUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  errorMessage.value = ''

  if (!file.type.startsWith('image/')) {
    errorMessage.value = 'Please select a valid image.'
    target.value = ''
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    errorMessage.value = 'Please choose an image smaller than 10 MB.'
    target.value = ''
    return
  }

  try {
    imageUrl.value = await compressImage(file)

    console.log(
      'Compressed image size:',
      (imageUrl.value.length * 3 / 4 / 1024).toFixed(2),
      'KB',
    )
  } catch (error) {
    console.error('Image compression error:', error)

    errorMessage.value = error instanceof Error
      ? error.message
      : 'Unable to process image.'
  }
}

// Remove image
function removeImage() {
  imageUrl.value = ''

  if (imageInput.value) {
    imageInput.value.value = ''
  }
}

// Submit opportunity
async function submitOpportunity() {
  errorMessage.value = ''
  successMessage.value = ''

  if (!isAdmin.value) {
    errorMessage.value = 'Only administrators can create opportunities.'
    return
  }

  if (!canSubmit.value) {
    errorMessage.value = 'Please complete all required fields and upload an image.'
    return
  }

  submitting.value = true

  try {
    const newOpportunity: Opportunity = {
      id: `opp-${Date.now()}`,
      title: title.value.trim(),
      provider: provider.value.trim(),
      category: category.value as Opportunity['category'],
      country: country.value.trim(),
      description: description.value.trim(),
      funding: funding.value.trim(),
      fundingType: fundingType.value as Opportunity['fundingType'],
      deadline: deadline.value,
      studyLevel: toArray(studyLevel.value),
      fieldOfStudy: toArray(fieldOfStudy.value),
      imageUrl: imageUrl.value,
      eligibility: toArray(eligibility.value),
      benefits: toArray(benefits.value),
    }

    await createOpportunity(newOpportunity)

    successMessage.value = 'Opportunity created successfully!'

    // Redirect after successful submission
    setTimeout(() => {
      router.push('/explore')
    }, 1000)
  } catch (error) {
    console.error('Create opportunity error:', error)

    errorMessage.value = error instanceof Error
      ? error.message
      : 'Failed to create opportunity. Please try again.'
  } finally {
    submitting.value = false
  }
}

function cancel() {
  router.push('/explore')
}
</script>

<template>
  <main class="create-page">
    <div class="page-header">
      <div>
        <p class="eyebrow">ADMIN DASHBOARD</p>
        <h1>Create Opportunity</h1>
        <p class="subtitle">
          Add a new scholarship, internship, or other opportunity.
        </p>
      </div>

      <button class="back-button" type="button" @click="cancel">
        ← Back to Explore
      </button>
    </div>

    <div v-if="!isAdmin" class="message error-message">
      You do not have permission to create opportunities.
    </div>

    <form v-else class="form-layout" @submit.prevent="submitOpportunity">
      <section class="form-card">
        <h2>Basic Information</h2>
        <p class="section-description">
          Enter the main information about this opportunity.
        </p>

        <div class="form-group">
          <label for="title">Opportunity Title *</label>
          <input
            id="title"
            v-model="title"
            type="text"
            placeholder="e.g. International Scholarship 2027"
            required
          />
        </div>

        <div class="form-group">
          <label for="provider">Provider *</label>
          <input
            id="provider"
            v-model="provider"
            type="text"
            placeholder="e.g. University of Tokyo"
            required
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="category">Category *</label>
            <select id="category" v-model="category" required>
              <option value="Scholarship">Scholarship</option>
              <option value="Competition">Competition</option>
              <option value="Fellowship">Fellowship</option>
              <option value="Internship">Internship</option>
              <option value="Research">Research</option>
            </select>
          </div>

          <div class="form-group">
            <label for="country">Country *</label>
            <input
              id="country"
              v-model="country"
              type="text"
              placeholder="e.g. Japan"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label for="description">Description *</label>
          <textarea
            id="description"
            v-model="description"
            rows="5"
            placeholder="Describe this opportunity..."
            required
          ></textarea>
        </div>
      </section>

      <section class="form-card">
        <h2>Funding and Deadline</h2>
        <p class="section-description">
          Provide financial information and application deadline.
        </p>

        <div class="form-group">
          <label for="funding">Funding Amount / Description *</label>
          <input
            id="funding"
            v-model="funding"
            type="text"
            placeholder="e.g. Full tuition + monthly allowance"
            required
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="fundingType">Funding Type *</label>
            <select id="fundingType" v-model="fundingType" required>
              <option value="Fully Funded">Fully Funded</option>
              <option value="Partially Funded">Partially Funded</option>
              <option value="Award">Award</option>
            </select>
          </div>

          <div class="form-group">
            <label for="deadline">Application Deadline *</label>
            <input
              id="deadline"
              v-model="deadline"
              type="date"
              required
            />
          </div>
        </div>
      </section>

      <section class="form-card">
        <h2>Additional Details</h2>
        <p class="section-description">
          Add study levels, eligible fields, requirements, and benefits.
          Separate multiple items with commas or new lines.
        </p>

        <div class="form-group">
          <label for="studyLevel">Study Level</label>
          <textarea
            id="studyLevel"
            v-model="studyLevel"
            rows="2"
            placeholder="Bachelor, Master, PhD"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="fieldOfStudy">Fields of Study</label>
          <textarea
            id="fieldOfStudy"
            v-model="fieldOfStudy"
            rows="3"
            placeholder="Computer Science, Engineering, Business"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="eligibility">Eligibility Requirements</label>
          <textarea
            id="eligibility"
            v-model="eligibility"
            rows="3"
            placeholder="Enter each requirement..."
          ></textarea>
        </div>

        <div class="form-group">
          <label for="benefits">Benefits</label>
          <textarea
            id="benefits"
            v-model="benefits"
            rows="3"
            placeholder="Enter the benefits..."
          ></textarea>
        </div>
      </section>

      <section class="form-card">
        <h2>Opportunity Image</h2>
        <p class="section-description">
          Upload a photo representing this opportunity.
          Images are automatically compressed before submission.
        </p>

        <div v-if="!imageUrl" class="upload-area">
          <div class="upload-icon">↑</div>
          <p>Choose an opportunity image</p>
          <span>JPG, PNG, or WebP. Maximum original size: 10 MB.</span>

          <input
            ref="imageInput"
            type="file"
            accept="image/*"
            @change="handleImageUpload"
          />
        </div>

        <div v-else class="image-preview">
          <img :src="imageUrl" alt="Opportunity preview" />

          <div class="image-actions">
            <button type="button" class="remove-button" @click="removeImage">
              Remove Image
            </button>

            <button
              type="button"
              class="change-button"
              @click="imageInput?.click()"
            >
              Change Image
            </button>
          </div>

          <input
            ref="imageInput"
            type="file"
            accept="image/*"
            class="hidden-input"
            @change="handleImageUpload"
          />

          <p class="image-size">
            Compressed image:
            {{ (imageUrl.length * 3 / 4 / 1024).toFixed(2) }} KB
          </p>
        </div>
      </section>

      <div v-if="errorMessage" class="message error-message">
        {{ errorMessage }}
      </div>

      <div v-if="successMessage" class="message success-message">
        {{ successMessage }}
      </div>

      <div class="form-actions">
        <button
          type="button"
          class="cancel-button"
          @click="cancel"
          :disabled="submitting"
        >
          Cancel
        </button>

        <button
          type="submit"
          class="submit-button"
          :disabled="submitting || !canSubmit"
        >
          {{ submitting ? 'Publishing...' : 'Publish Opportunity' }}
        </button>
      </div>
    </form>
  </main>
</template>

<style scoped>
.create-page {
  max-width: 950px;
  margin: 0 auto;
  padding: 40px 24px 70px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 32px;
}

.eyebrow {
  color: #2878ff;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
}

h1 {
  margin: 8px 0;
  color: #153a8a;
  font-size: 32px;
}

.subtitle,
.section-description {
  color: #64748b;
  line-height: 1.6;
}

.back-button,
.cancel-button,
.remove-button,
.change-button {
  padding: 11px 17px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: white;
  color: #334155;
  cursor: pointer;
}

.form-layout {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-card {
  padding: 28px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  box-shadow: 0 4px 16px rgb(15 23 42 / 4%);
}

.form-card h2 {
  margin: 0 0 8px;
  color: #153a8a;
  font-size: 21px;
}

.section-description {
  margin-bottom: 24px;
  font-size: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-group label {
  color: #334155;
  font-weight: 600;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: white;
  color: #334155;
  font: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #2878ff;
  box-shadow: 0 0 0 3px #dbeafe;
}

.form-group textarea {
  resize: vertical;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.upload-area {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 40px 20px;
  border: 2px dashed #93c5fd;
  border-radius: 12px;
  background: #f8fbff;
  text-align: center;
}

.upload-area p {
  margin: 0;
  color: #153a8a;
  font-weight: 600;
}

.upload-area span {
  color: #64748b;
  font-size: 12px;
}

.upload-area input {
  max-width: 250px;
}

.upload-icon {
  display: grid;
  place-items: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #dbeafe;
  color: #2563eb;
  font-size: 25px;
}

.image-preview {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.image-preview img {
  width: 100%;
  max-height: 300px;
  border-radius: 10px;
  object-fit: contain;
  background: #f1f5f9;
}

.image-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.remove-button {
  color: #dc2626;
  border-color: #fecaca;
}

.change-button {
  color: #2563eb;
  border-color: #bfdbfe;
}

.hidden-input {
  display: none;
}

.image-size {
  color: #64748b;
  font-size: 12px;
}

.message {
  padding: 14px 16px;
  border-radius: 8px;
  line-height: 1.5;
}

.error-message {
  color: #b91c1c;
  background: #fee2e2;
  border: 1px solid #fecaca;
}

.success-message {
  color: #047857;
  background: #d1fae5;
  border: 1px solid #a7f3d0;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.submit-button {
  padding: 13px 24px;
  color: white;
  background: #2878ff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.submit-button:hover:not(:disabled) {
  background: #1d4ed8;
}

.submit-button:disabled,
.cancel-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 650px) {
  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .form-card {
    padding: 20px;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions button {
    width: 100%;
  }
}
</style>
