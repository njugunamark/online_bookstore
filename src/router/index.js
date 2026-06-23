import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/components/LandingPage.vue'
import Admin from '@/components/Admin.vue'
import Books from '@/components/Books.vue'
import Cart from '@/components/Cart.vue'
import Library from '@/components/Library.vue'
import Profile from '@/components/Profile.vue'
import Viewbook from '@/components/Viewbook.vue'
import Wishlist from '@/components/Wishlist.vue'
import Signup from '@/components/Signup.vue'
import login from '@/components/login.vue'
import { components } from 'vuetify/dist/vuetify.js'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
    path: `/`,
     component: LandingPage
  },
  {
    path: `/admin`,
     component: Admin
  },
  {
    path: `/books`,
     component:Books
  },
  {
    path: `/cart`,
     component: Cart
  },
  {
    path: `/library`,
     component: Library
  },
  {
    path: `/profile`,
     component: Profile
  },
  {
    path: `/viewbook`,
     component: Viewbook
  },
  {
    path: `/wishlist`,
     component: Wishlist
  },
  {
    path: `/signup`,
     component: Signup
  },
  {
    path: '/login',
     component: login
  }

    
  ],
})

export default router
