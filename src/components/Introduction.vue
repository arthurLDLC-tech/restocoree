<script setup>
import img1 from "../assets/bibimbap.jpg";
import img2 from "../assets/kimchi.jpg";
import img3 from "../assets/japchae.png";
</script>

<template>
  <section class="introduction">
    <div class="container">
      <h1 class="title">Cuisine aux Émotions et Goûts Coréens</h1>

      <div class="contact">
        <strong>Téléphone :</strong> 07 81 53 85 36 — <strong>Email :</strong> ssamcoree@gmail.com
      </div>
      
      <div class="content">
        <p>
          Tout comme ma grand-mère m'a appris, je pense que il faut faire attention à la nourriture qui m’entoure. Je crois que la cuisine coréenne commence chez nous, là où nous vivons.
        </p>
        <p>
          Je souhaite donc élaborer des sauces coréennes fermentées à partir d'ingrédients locaux (pâte de soja et sauce soja à base de fougères, de champignons et de lentilles, sirop de riz et pâte de piments). Je crois qu'il s'agit d'un acte de renaissance de la terre et que c'est aussi la valeur et la philosophie de la cuisine coréenne.
        </p>
        <p>
          Je me rappelle ces valeurs à chaque fois et cuisine en pensant à l'importance des ingrédients et de la nature qui m'entoure.
        </p>
      </div>

      <div class="home-images">
        <img :src="img1" alt="Bibimbap" />
        <img :src="img2" alt="Kimchi" />
        <img :src="img3" alt="Japchae" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.introduction {
  padding: 3rem 1.5rem;
  background-color: transparent; /* Transparent to show global gradient */
  color: var(--color-text-darker);
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.title {
  font-family: 'Borel', cursive;
  font-size: 2.5rem;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.contact {
  margin-bottom: 1rem;
  color: var(--color-text-dark);
  font-size: 1rem;
}

.content p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text-dark);
  margin-bottom: 1.5rem;
  text-align: justify;
}

.content p:last-child {
  margin-bottom: 0;
}

.home-images {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  justify-content: center;
  flex-wrap: wrap;
}

.home-images img {
  width: 30%;
  min-width: 200px;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.home-images img:hover {
  transform: translateY(-5px);
}

@media (max-width: 600px) {
  .title {
    font-size: 2rem;
  }
  
  .content p {
    text-align: left;
  }

  .home-images img {
    width: 100%;
  }
}
</style>
