<script setup>
</script>

<template>
  <div class="services">
    <div class="container">
      <h1 class="title">Food Truck</h1>
      
      <div class="service-section">
        <h2>Pour un évènement privé</h2>
        <p class="subtitle">Mariage, séminaire, anniversaire, etc, je vous propose un service de traiteur.</p>
        <p>Buffet ou service à l'assiette avec mon foodtruck, plusieurs formules sont possibles, n'hésitez pas à me contacter pour discuter de vos besoins et envies.</p>
      </div>

      <div class="service-section">
        <h2>Pour un évènement public</h2>
        <p class="subtitle">Festival, foire, concert, marché...je suis heureux de participer à des évènements conviviaux.</p>
        <p>Je peux venir avec mon foodtruck pour proposer mes plats coréens végétariens sur place!</p>
        <p>N'hésitez pas à prendre contact si vous organisez un évènement.</p>
      </div>
      
      <div class="contact-cta">
        <a href="mailto:ssamcoree@gmail.com" class="cta-button">Me contacter</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.services {
  padding: 3rem 1.5rem;
  background-color: var(--color-bg-light);
  color: var(--color-text-darker);
  min-height: 60vh;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.title {
  font-family: 'Borel', cursive;
  font-size: 2.5rem;
  color: var(--color-primary);
  margin-bottom: 2rem;
  font-weight: 700;
  text-align: center;
}

.service-section {
  margin-bottom: 3rem;
  background-color: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.service-section h2 {
  font-family: 'Borel', cursive;
  font-size: 1.8rem;
  color: var(--color-accent-red);
  margin-bottom: 1rem;
}

.subtitle {
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: var(--color-text-darker);
}

p {
  color: var(--color-text-dark);
  line-height: 1.6;
}

.contact-cta {
  text-align: center;
  margin-top: 2rem;
}

.cta-button {
  display: inline-block;
  background-color: var(--color-primary);
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  transition: background-color 0.3s;
}

.cta-button:hover {
  background-color: var(--color-accent-red);
}
</style>
