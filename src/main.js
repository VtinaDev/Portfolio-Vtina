import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import tiltCards from './tiltCards'
import './style.css'

createApp(App).directive('tilt-cards', tiltCards).use(router).mount('#app')
