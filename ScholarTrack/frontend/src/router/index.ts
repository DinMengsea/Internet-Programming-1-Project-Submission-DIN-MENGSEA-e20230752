
import { createRouter, createWebHistory } from 'vue-router'
import ExplorePage from '../view/ExplorePage.vue'
import OpportunitiesDetailPage from '../view/OpportunitiesDetailPage.vue'
import NotFoundView from '../view/NotFoundView.vue'
import Homepage from '../view/Homepage.vue'
import CreateOpportunityPage from '../view/CreateOpportunityPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'Home',
      component: Homepage,
    },
    {
      path: '/explore',
      name: 'explore',
      component: ExplorePage,
    },
    {
      path: '/opportunities/:id',
      name: 'opportunity-detail',
      component: OpportunitiesDetailPage,
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
    {
      path: '/opportunities/new',
      name: 'CreateOpportunity',
      component: CreateOpportunityPage,
      meta: { adminOnly: true },
    }
  ],
})

export default router
