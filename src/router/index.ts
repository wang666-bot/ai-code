import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
// import HomaPage from '../views/HomaPage.vue'
import UserLoginPage from '../views/user/UserLoginPage.vue'
import UserRegisterPage from '../views/user/UserRegisterPage.vue'
// import UserManagePage from '../views/admin/UserManagePage.vue'
// import App from '../App.vue'
// 路由配置
const routes: Array<RouteRecordRaw> = [
  {
    path:'/',
    name:'',
    component: UserLoginPage
  },
  {
    path:'/user/login',
    name:'用户登陆',
    component: UserLoginPage
  },
  {
    path:'/user/register',
    name:'用户注册',
    component: UserRegisterPage
  },
  // {
  //   path:'/admin/userManage',
  //   name:'用户管理',
  //   component: UserManagePage
  // }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局前置守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = `${to.meta.title || '应用'} - AI零代码应用生成平台`
  next()
})

export default router