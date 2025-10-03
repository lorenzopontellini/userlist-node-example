<template>
  <div id="app">
    <button v-if="loggedIn" @click="logout">Logout</button>
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      loggedIn: !!localStorage.getItem("authToken")
    };
  },
  created() {
    this.$root.$on("login-status-changed", (status) => {
      this.loggedIn = status;
    });
    const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minuti
    const loginTimestamp = localStorage.getItem("loginTimestamp");
    if (loginTimestamp && Date.now() - loginTimestamp > SESSION_TIMEOUT_MS) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("loginTimestamp");
      this.$router.push("/login"); // opzionale redirect a login
    }
  },
  mounted() {
    this.startAutoLogoutTimer();
  },
  computed: {
    loggedIn() {
      return !!localStorage.getItem("authToken");
    }
  },
  methods: {
    logout() {
      localStorage.removeItem("authToken");
      localStorage.removeItem("loginTimestamp");
      this.loggedIn = false;
      this.$router.push("/login");  
    },
    startAutoLogoutTimer() {
    const loginTimestamp = localStorage.getItem("loginTimestamp");
    if (loginTimestamp) {
      const elapsed = Date.now() - loginTimestamp;
      const timeout = Math.max(0, SESSION_TIMEOUT_MS - elapsed);
      setTimeout(() => {
        this.logout();
      }, timeout);
    }
  },
  },
  watch: {
    // Aggiorna loggedIn se cambia localStorage (opzionale)
  }
};
</script>
