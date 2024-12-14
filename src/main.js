import '@/assets/css/global.css';
import '@/assets/css/reset.css';
import '@/assets/css/scrollbar-lock.css';
import 'swiper/css/bundle';

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount('#app');
