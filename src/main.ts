import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/vReveal'
import './styles/tokens.css'
import './styles/global.css'

createApp(App).directive('reveal', vReveal).mount('#app')
