import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/scss/bootstrap.scss'
import './styles.scss'

const app = createApp(App)
app.use(router)
app.mount('#app')

