<script setup>
import { ref } from 'vue'

const phoneNumber = ref('+33 1 23 45 67 89')
const menuItems = ref([
  { name: 'Accueil', link: '#' },
  { name: 'Epicerie', link: '#' },
  { name: 'Services', link: '#' }
])
</script>

<template>
  <nav class="navbar">
    <div class="navbar-container">
        <!-- Logo or Brand Name (Optional - but good for structure) -->
      <div class="navbar-brand">
        Site Coréen
      </div>

      <ul class="navbar-menu">
        <li v-for="item in menuItems" :key="item.name" class="navbar-item">
          <a :href="item.link" class="navbar-link">{{ item.name }}</a>
        </li>
      </ul>

      <div class="navbar-contact">
        <a :href="'tel:' + phoneNumber.replace(/\s/g, '')" class="phone-number">{{ phoneNumber }}</a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 1rem 2rem;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  font-family: 'Inter', sans-serif; /* Example font */
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.navbar-brand {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}

.navbar-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.navbar-link {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  font-size: 1rem;
  transition: color 0.3s ease;
}

.navbar-link:hover {
  color: #42b883; /* Vue Green as accent */
}

.navbar-contact {
  display: flex;
  align-items: center;
}

.phone-number {
  text-decoration: none;
  font-weight: bold;
  color: #ffffff;
  background-color: #42b883; /* Vue Green */
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.phone-number:hover {
  background-color: #3aa876;
}
</style>