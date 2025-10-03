<template>
  <div>
    <h3>Elenco Utenti</h3>
    <ul>
      <li v-for="user in users" :key="user.id">
        <router-link :to="`/users/${user.id}`">{{ user.name }}</router-link> —
        {{ user.email }}
        <button @click="$emit('delete', user.id)">Elimina</button>
        <button @click="$emit('edit', user)">Modifica</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "UserList",
  props: {
    users: { type: Array, required: true }
  }
};
</script>
