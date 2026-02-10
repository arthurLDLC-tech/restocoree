<script setup>
import Navbar from './components/navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Navbar />
  <div class="content">
    <RouterView />
  </div>
  <Footer />
</template>
