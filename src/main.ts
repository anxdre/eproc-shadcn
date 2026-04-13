import { createApp } from 'vue'
import App from './App.vue'

import './assets/index.css'
import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import SignIn from "@/views/SignIn.vue";
import { autoAnimatePlugin } from "@formkit/auto-animate/vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {path: '/',name:'',component:Home},
    {path: '/sign-in',name:'sign-in',component:SignIn},
  ],
})

createApp(App)
  .use(router)
  .use(autoAnimatePlugin)
  .mount('#app')
