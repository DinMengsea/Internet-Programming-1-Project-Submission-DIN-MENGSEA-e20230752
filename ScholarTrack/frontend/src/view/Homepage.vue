
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import Navbar from '../components/Navbar.vue'


// Carousel slides
const slides = [
  {
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=2000&q=85',
    eyebrow: 'YOUR JOURNEY STARTS HERE',
    title: 'Your Future Starts With an Opportunity.',
    description:
      'Discover scholarships, internships, competitions, and opportunities that help you achieve your dreams.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=85',
    eyebrow: 'EXPLORE YOUR POTENTIAL',
    title: 'Make Every Opportunity Count.',
    description:
      'Find the right opportunities, develop your skills, and take the next step toward your future.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=2000&q=85',
    eyebrow: 'BUILD YOUR FUTURE',
    title: 'Dream Bigger. Go Further.',
    description:
      'Connect your ambitions with opportunities that can open doors to a brighter future.',
  },
]

// Carousel state
const currentSlide = ref(0)

const activeSlide = computed(() => {
  return slides[currentSlide.value] ?? slides[0]!
})

let slideTimer: ReturnType<typeof setInterval> | undefined

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

function previousSlide() {
  currentSlide.value =
    (currentSlide.value - 1 + slides.length) % slides.length
}

function goToSlide(index: number) {
  if (index >= 0 && index < slides.length) {
    currentSlide.value = index
  }
}

function stopAutoSlide() {
  if (slideTimer !== undefined) {
    clearInterval(slideTimer)
    slideTimer = undefined
  }
}

function startAutoSlide() {
  stopAutoSlide()
  slideTimer = setInterval(nextSlide, 5000)
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  stopAutoSlide()
})
</script>

<template>
  <div class="homepage">

    <!-- Shared Navigation -->
    <Navbar />

    <!-- Hero Carousel -->
    <section
      class="hero-carousel"
      @mouseenter="stopAutoSlide"
      @mouseleave="startAutoSlide"
    >
      <!-- Background images -->
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="hero-slide"
        :class="{ visible: currentSlide === index }"
        :style="{ backgroundImage: `url(${slide.image})` }"
      ></div>

      <div class="hero-overlay"></div>

      <!-- Hero content -->
      <div class="hero-content">
        <Transition name="fade" mode="out-in">
          <div :key="currentSlide" class="hero-text">
            <span class="hero-eyebrow">
              {{ activeSlide.eyebrow }}
            </span>

            <h1>{{ activeSlide.title }}</h1>

            <p>{{ activeSlide.description }}</p>

            <div class="hero-actions">
              <RouterLink to="/explore" class="primary-button">
                Explore Opportunities
                <span>→</span>
              </RouterLink>

              <RouterLink to="/signup" class="outline-button">
                Create an Account
              </RouterLink>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Previous button -->
      <button
        class="carousel-arrow previous"
        @click="previousSlide"
        aria-label="Previous slide"
      >
        &#10094;
      </button>

      <!-- Next button -->
      <button
        class="carousel-arrow next"
        @click="nextSlide"
        aria-label="Next slide"
      >
        &#10095;
      </button>

      <!-- Slide indicators -->
      <div class="carousel-indicators">
        <button
          v-for="(slide, index) in slides"
          :key="index"
          :class="{ active: currentSlide === index }"
          @click="goToSlide(index)"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>

      <!-- Slide counter -->
      <div class="slide-counter">
        {{ String(currentSlide + 1).padStart(2, '0') }}
        <span>/ {{ String(slides.length).padStart(2, '0') }}</span>
      </div>
    </section>

    <!-- Introduction -->
    <section class="intro-section">
      <div class="section-label">WELCOME TO SCHOLARTRACK</div>

      <h2>
        Opportunities are everywhere.
        <span>Your next step starts here.</span>
      </h2>

      <p>
        ScholarTrack is a platform designed to help students discover
        opportunities for learning, growth, and career development.
        Find opportunities that match your interests and ambitions
        all in one place.
      </p>

      <RouterLink to="/explore" class="text-link">
        Discover opportunities <span>→</span>
      </RouterLink>
    </section>

    <!-- Features -->
    <section class="features-section">
      <div class="section-heading">
        <div class="section-label">WHAT YOU CAN DISCOVER</div>

        <h2>Find the opportunity that fits you.</h2>

        <p>
          Explore different paths to develop your knowledge,
          experience, and future career.
        </p>
      </div>

      <div class="features-grid">
        <article class="feature-card">
          <div class="feature-icon scholarship-icon">✦</div>
          <h3>Scholarships</h3>
          <p>
            Discover financial support and scholarship programs
            to continue your education.
          </p>
        </article>

        <article class="feature-card">
          <div class="feature-icon internship-icon">⌘</div>
          <h3>Internships</h3>
          <p>
            Gain practical experience and develop skills
            through internship opportunities.
          </p>
        </article>

        <article class="feature-card">
          <div class="feature-icon competition-icon">◇</div>
          <h3>Competitions</h3>
          <p>
            Challenge yourself, demonstrate your abilities,
            and achieve new milestones.
          </p>
        </article>

        <article class="feature-card">
          <div class="feature-icon research-icon">◎</div>
          <h3>Research & Fellowships</h3>
          <p>
            Explore research programs and fellowships
            that support your academic journey.
          </p>
        </article>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="cta-section">
      <div>
        <span class="cta-label">YOUR FUTURE IS WAITING</span>

        <h2>Ready to discover what's possible?</h2>

        <p>
          Start exploring opportunities and take the next step
          toward achieving your goals.
        </p>
      </div>

      <RouterLink to="/explore" class="cta-button">
        Explore Now <span>→</span>
      </RouterLink>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <RouterLink to="/" class="footer-brand">
        Scholar<span>Track</span>
      </RouterLink>

      <p>Discover opportunities. Build your future.</p>

      <span class="copyright">
        © {{ new Date().getFullYear() }} ScholarTrack. All rights reserved.
      </span>
    </footer>

  </div>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #F5F5EF;
  color: #263536;
}

:global(button) {
  font-family: inherit;
}

.homepage {
  width: 100%;
  overflow: hidden;
  background: #F5F5EF;
}

/* Hero carousel */
.hero-carousel {
  position: relative;
  width: 100%;
  min-height: 570px;
  height: 72vh;
  max-height: 720px;
  overflow: hidden;
  background: #263536;
}

.hero-slide {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transform: scale(1.04);
  transition: opacity 1s ease, transform 6s ease;
}

.hero-slide.visible {
  opacity: 1;
  transform: scale(1);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(12, 38, 37, 0.83) 0%,
    rgba(12, 38, 37, 0.58) 48%,
    rgba(12, 38, 37, 0.12) 100%
  );
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  height: 100%;
  min-height: 570px;
  display: flex;
  align-items: center;
  padding: 0 12%;
  color: white;
}

.hero-text {
  max-width: 690px;
}

.hero-eyebrow {
  display: inline-block;
  color: #B5DED0;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 3px;
  margin-bottom: 22px;
}

.hero-text h1 {
  font-size: clamp(38px, 5.5vw, 68px);
  line-height: 1.12;
  letter-spacing: -2px;
  font-weight: 800;
  margin: 0 0 22px;
  max-width: 700px;
}

.hero-text p {
  font-size: 17px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.88);
  max-width: 560px;
  margin-bottom: 35px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.primary-button,
.outline-button {
  min-height: 51px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 0 23px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
  transition: 0.25s;
}

.primary-button {
  background: #176B68;
  color: white;
}

.primary-button:hover {
  background: #21827C;
  transform: translateY(-3px);
}

.outline-button {
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.08);
}

.outline-button:hover {
  background: white;
  color: #176B68;
}

/* Carousel arrows */
.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.23);
  color: white;
  font-size: 17px;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: 0.25s;
}

.carousel-arrow:hover {
  background: #176B68;
  border-color: #176B68;
}

.carousel-arrow.previous {
  left: 30px;
}

.carousel-arrow.next {
  right: 30px;
}

/* Indicators */
.carousel-indicators {
  position: absolute;
  z-index: 4;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 10px;
}

.carousel-indicators button {
  width: 10px;
  height: 10px;
  padding: 0;
  border: none;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: 0.3s;
}

.carousel-indicators button.active {
  width: 30px;
  background: white;
}

.slide-counter {
  position: absolute;
  z-index: 4;
  bottom: 25px;
  right: 8%;
  color: white;
  font-size: 15px;
  font-weight: 700;
}

.slide-counter span {
  color: rgba(255, 255, 255, 0.55);
}

/* Text transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Introduction */
.intro-section {
  max-width: 900px;
  margin: 0 auto;
  padding: 105px 25px 100px;
  text-align: center;
}

.section-label {
  color: #176B68;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2.5px;
  margin-bottom: 20px;
}

.intro-section h2 {
  font-size: clamp(30px, 4vw, 43px);
  line-height: 1.3;
  letter-spacing: -1.3px;
  margin: 0 0 20px;
}

.intro-section h2 span {
  color: #176B68;
}

.intro-section > p {
  max-width: 700px;
  margin: 0 auto 25px;
  color: #687674;
  font-size: 16px;
  line-height: 1.9;
}

.text-link {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  color: #176B68;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
}

.text-link:hover {
  gap: 15px;
}

/* Features */
.features-section {
  padding: 90px 8%;
  background: #EBF1EA;
}

.section-heading {
  text-align: center;
  max-width: 650px;
  margin: 0 auto 50px;
}

.section-heading h2 {
  font-size: clamp(28px, 4vw, 38px);
  letter-spacing: -1px;
  margin: 0 0 15px;
}

.section-heading p {
  color: #687674;
  font-size: 15px;
  line-height: 1.8;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
  max-width: 1250px;
  margin: 0 auto;
}

.feature-card {
  padding: 30px 25px;
  border-radius: 13px;
  background: white;
  border: 1px solid #e5eae3;
  transition: 0.3s;
}

.feature-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 15px 35px rgba(23, 107, 104, 0.09);
}

.feature-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  font-size: 25px;
  margin-bottom: 23px;
}

.scholarship-icon {
  background: #E5F1E9;
  color: #176B68;
}

.internship-icon {
  background: #F9ECDD;
  color: #B87831;
}

.competition-icon {
  background: #EAEAF7;
  color: #6A68A6;
}

.research-icon {
  background: #E4EEF1;
  color: #3E7581;
}

.feature-card h3 {
  font-size: 18px;
  margin: 0 0 12px;
}

.feature-card p {
  font-size: 14px;
  line-height: 1.8;
  color: #74817E;
  margin: 0;
}

/* Call to action */
.cta-section {
  margin: 90px 8%;
  padding: 55px 7%;
  border-radius: 18px;
  background: #176B68;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.cta-label {
  color: #B5DED0;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.cta-section h2 {
  font-size: clamp(25px, 3vw, 36px);
  margin: 15px 0;
}

.cta-section p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.7;
  max-width: 560px;
  margin: 0;
}

.cta-button {
  flex-shrink: 0;
  padding: 16px 24px;
  border-radius: 8px;
  background: white;
  color: #176B68;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  transition: 0.2s;
}

.cta-button:hover {
  background: #E7F2ED;
  transform: translateY(-3px);
}

/* Footer */
.footer {
  padding: 35px 8%;
  background: #263536;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
}

.footer-brand {
  color: white;
  text-decoration: none;
  font-size: 21px;
  font-weight: 800;
}

.footer-brand span {
  color: #79B7A8;
}

.footer p {
  color: #B6C4C1;
  font-size: 13px;
}

.copyright {
  color: #A8B8B4;
  font-size: 12px;
}

/* Responsive */
@media (max-width: 900px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero-content {
    padding: 0 10%;
  }
}

@media (max-width: 600px) {
  .navbar {
    height: auto;
    min-height: 75px;
    padding: 15px 5%;
    flex-wrap: wrap;
    gap: 15px;
  }

  .hero-carousel,
  .hero-content {
    min-height: 570px;
  }

  .hero-content {
    padding: 0 9%;
  }

  .hero-text h1 {
    font-size: 42px;
  }

  .hero-text p {
    font-size: 14px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .primary-button,
  .outline-button {
    min-height: 46px;
  }

  .carousel-arrow {
    width: 35px;
    height: 35px;
    font-size: 13px;
  }

  .carousel-arrow.previous {
    left: 10px;
  }

  .carousel-arrow.next {
    right: 10px;
  }

  .features-section {
    padding: 70px 6%;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .cta-section {
    margin: 60px 5%;
    padding: 35px 25px;
    flex-direction: column;
    align-items: flex-start;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 35px 7%;
  }
}
</style>
