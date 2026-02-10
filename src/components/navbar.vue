<script setup>
import { ref } from 'vue'

const phoneNumber = ref('07 81 53 85 36')
const menuItems = ref([
  { name: 'Accueil', link: '/' },
  { name: 'Epicerie', link: '/epicerie' },
  { name: 'Services', link: '/services' }
])
</script>

<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-brand">
        SSAM CORÉE
      </div>

      <ul class="navbar-menu">
        <li v-for="item in menuItems" :key="item.name" class="navbar-item">
          <router-link :to="item.link" class="navbar-link">{{ item.name }}</router-link>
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
  background-color: var(--color-bg-light);
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 0.5rem 2rem;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  font-family: 'KERIS KEDU Line', sans-serif;
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.navbar-brand {
  font-family: 'Borel', cursive;
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 2px;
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
  color: var(--color-text-dark);
  font-weight: 500;
  font-size: 1.2rem;
  transition: color 0.3s ease;
}

.navbar-link:hover {
  color: var(--color-accent-red);
}

.navbar-contact {
  display: flex;
  align-items: center;
}

.phone-number {
  text-decoration: none;
  font-weight: bold;
  color: #ffffff;
  background-color: var(--color-accent-dark-red);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.phone-number:hover {
  background-color: var(--color-accent-red);
}
</style>