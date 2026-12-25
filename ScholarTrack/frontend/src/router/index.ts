
import { createRouter, createWebHistory } from 'vue-router'
import ExplorePage from '../view/ExplorePage.vue'
import OpportunitiesDetailPage from '../view/OpportunitiesDetailPage.vue'
import NotFoundView from '../view/NotFoundView.vue'
import Homepage from '../view/Homepage.vue'
import CreateOpportunityPage from '../view/CreateOpportunityPage.vue'
import SignupPage from '../view/SignupPage.vue'
import LoginPage from '../view/LoginPage.vue'
import AdminApplicationsPage from '../view/AdminApplicationsPage.vue'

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
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/signup',
      name: 'Signup',
      component: SignupPage,
    },
    {
      path: '/opportunities/new',
      name: 'CreateOpportunity',
      component: CreateOpportunityPage,
      meta: { adminOnly: true },
    },
    {
      path: '/opportunities/:id',
      name: 'opportunity-detail',
      component: OpportunitiesDetailPage,
      props: true,
    },
    {
      path: '/admin/applications',
      name: 'admin-applications',
      component: AdminApplicationsPage,
      meta: { adminOnly: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
  ],
})

export default router
