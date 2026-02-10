<script setup>
import instagramLogo from '../assets/Instagram_icon.png'
import facebookLogo from '../assets/Facebook_Logo_2023.png'
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="social-links">
        <a href="https://www.instagram.com/ssamcoree" target="_blank" rel="noopener noreferrer">
          <img :src="instagramLogo" alt="Instagram" class="social-icon" />
        </a>
        <a href="https://www.facebook.com/ssamcoree" target="_blank" rel="noopener noreferrer">
          <img :src="facebookLogo" alt="Facebook" class="social-icon" />
        </a>
      </div>
      
      <div class="contact-info">
        <a href="mailto:ssamcoree@gmail.com">ssamcoree@gmail.com</a>
      </div>

      <div class="copyright">
        <p>&copy; SSAM Corée 2021-2025   /    <a href="#">Mentions légales</a></p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--color-text-darker);
  color: #fff;
  padding: 2rem 1rem;
  margin-top: 3rem;
  width: 100%;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.social-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.social-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.social-links a:hover .social-icon {
  transform: scale(1.1);
}

.social-links a:hover {
  color: var(--color-accent-red);
}

.contact-info a {
  color: #ddd;
  text-decoration: none;
  transition: color 0.3s;
}

.contact-info a:hover {
  color: #fff;
}

.copyright {
  font-size: 0.9rem;
  color: #aaa;
  margin-top: 1rem;
}

.copyright a {
  color: #aaa;
  text-decoration: none;
}

.copyright a:hover {
  text-decoration: underline;
}
</style>
