<template>
  <div v-if="user">
    <h3>Dettaglio Utente</h3>
    <p><strong>Nome:</strong> {{ user.name }}</p>
    <p><strong>Email:</strong> {{ user.email }}</p>
    <button @click="$router.go(-1)">Torna indietro</button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { user: null };
  },
  created() {
    const id = this.$route.params.id;
    axios
      .get(`${process.env.VUE_APP_API_BASE_URL}/users/${id}`, {
        headers: { Authorization: "Basic " + localStorage.getItem("authToken") }
      })
      .then(res => {
        this.user = res.data;
      });
  }
};
</script>
