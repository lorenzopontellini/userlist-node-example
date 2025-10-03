<template>
  <div>
    <h2>Login</h2>
    <form @submit.prevent="login">
      <input v-model="username" placeholder="Username" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Login</button>
      <p v-if="error" style="color:red">{{ error }}</p>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { username: "", password: "", error: null };
  },
  methods: {
    login() {
      const token = btoa(`${this.username}:${this.password}`);
      axios
        .get(`${process.env.VUE_APP_API_BASE_URL}/login`, {
          headers: { Authorization: `Basic ${token}` }
        })
        .then(() => {
          localStorage.setItem("authToken", token);
          localStorage.setItem("loginTimestamp", Date.now())

          this.error = null;
          this.$router.push("/");

          this.$root.$emit("login-status-changed", true);
        })
        .catch(() => {
          this.error = "Credenziali errate";
        });
    }
  }
};
</script>
