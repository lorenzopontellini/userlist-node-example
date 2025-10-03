<template>
  <div>
    <UserList
      :users="users"
      @delete="deleteUser"
      @edit="startEdit"
    />
    <div v-if="editing">
      <h3>Modifica Utente</h3>
      <input v-model="editForm.name" />
      <input v-model="editForm.email" />
      <button @click="saveEdit">Salva</button>
      <button @click="cancelEdit">Annulla</button>
    </div>
    <div>
      <h3>Aggiungi Utente</h3>
      <input v-model="newUser.name" placeholder="Nome" />
      <input v-model="newUser.email" placeholder="Email" />
      <button @click="addUser">Aggiungi</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import UserList from "../components/UserList.vue";

export default {
  components: { UserList },
  data() {
    return {
      users: [],
      editing: false,
      editForm: { id: null, name: "", email: "" },
      newUser: { name: "", email: "" }
    };
  },
  created() {
    this.fetchUsers();
  },
  methods: {
    fetchUsers() {
      axios
        .get(`${process.env.VUE_APP_API_BASE_URL}/users`, {
          headers: { Authorization: "Basic " + localStorage.getItem("authToken") }
        })
        .then(res => {
          this.users = res.data;
        });
    },
    addUser() {
      axios
        .post(`${process.env.VUE_APP_API_BASE_URL}/users`, this.newUser, {
          headers: { Authorization: "Basic " + localStorage.getItem("authToken") }
        })
        .then(() => {
          this.newUser = { name: "", email: "" };
          this.fetchUsers();
        });
    },
    deleteUser(id) {
      axios
        .delete(`${process.env.VUE_APP_API_BASE_URL}/users/${id}`, {
          headers: { Authorization: "Basic " + localStorage.getItem("authToken") }
        })
        .then(() => {
          this.fetchUsers();
        });
    },
    startEdit(user) {
      this.editing = true;
      this.editForm = { ...user };
    },
    saveEdit() {
      axios
        .put(
          `${process.env.VUE_APP_API_BASE_URL}/users/${this.editForm.id}`,
          { name: this.editForm.name, email: this.editForm.email },
          { headers: { Authorization: "Basic " + localStorage.getItem("authToken") } }
        )
        .then(() => {
          this.editing = false;
          this.fetchUsers();
        });
    },
    cancelEdit() {
      this.editing = false;
      this.editForm = { id: null, name: "", email: "" };
    }
  }
};
</script>
