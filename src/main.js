import 'floating-vue/dist/style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import FloatingVue from 'floating-vue'
import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.use(FloatingVue)
app.mount('#app')