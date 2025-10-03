import Vue from "vue";
import Router from "vue-router";

import LoginView from "../views/LoginView.vue";
import UserListView from "../views/UserListView.vue";
import UserDetailsView from "../views/UserDetailsView.vue";

Vue.use(Router);

const router = new Router({
  mode: "history",
  routes: [
    { path: "/login", name: "login", component: LoginView },
    { path: "/", name: "users", component: UserListView },
    { path: "/users/:id", name: "user-details", component: UserDetailsView },
  ],
});

// Protezione delle rotte (redirect a login se non autenticato)
router.beforeEach((to, from, next) => {
  const publicPages = ["/login"];
  const authRequired = !publicPages.includes(to.path);
  const loggedIn = localStorage.getItem("authToken");

  if (authRequired && !loggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
