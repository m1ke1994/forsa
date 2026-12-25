import {createApp} from 'vue'
import {createRouter,createWebHistory} from 'vue-router'
import App from './App.vue'
import './style.css'
import './editorial.css'
import './premium.css'
import {revealGroup,glint} from './premiumMotion'
import {revealTitle} from './reveal'
const routes = [
 {path:'/',component:()=>import('./pages/Home.vue'),meta:{title:'Главная'}},
 {path:'/academy',component:()=>import('./pages/Academy.vue'),meta:{title:'Академия'}},
 {path:'/team',component:()=>import('./pages/Team.vue'),meta:{title:'Команда'}},
 {path:'/coaches',component:()=>import('./pages/Coaches.vue'),meta:{title:'Тренерский штаб'}},
 {path:'/matches',component:()=>import('./pages/Matches.vue'),meta:{title:'Матчи'}},
 {path:'/seasons',component:()=>import('./pages/Seasons.vue'),meta:{title:'Сезоны'}},
 {path:'/locations',component:()=>import('./pages/Locations.vue'),meta:{title:'Филиалы'}},
 {path:'/media',component:()=>import('./pages/Media.vue'),meta:{title:'Медиа'}},
 {path:'/:pathMatch(.*)*',component:()=>import('./pages/NotFound.vue'),meta:{title:'Страница не найдена'}}
]
const router=createRouter({history:createWebHistory(),routes,scrollBehavior(to,from,saved){return saved|| (to.hash?{el:to.hash,top:88}:{top:0})}})
router.afterEach(to=>{document.title='ФК ФОРСА · '+to.meta.title})
createApp(App).directive('reveal',revealTitle).directive('cinema-reveal',revealGroup).directive('glint',glint).use(router).mount('#app')
