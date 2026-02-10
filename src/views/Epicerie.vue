<script setup>
import img1 from "../assets/bibimbap.jpg";
import img2 from "../assets/kimchi.jpg";
import img3 from "../assets/japchae.png";
</script>

<template>
  <div class="epicerie">
    <div class="container">
      <div class="lead">
        <p>À base d'ingrédients frais, locaux, biologiques ou du potager — cuisine vegan et végétarienne.</p>
      </div>

      <div class="ssam">
        <h2>« Ssam »</h2>
        <p>
          Une pratique culinaire coréenne typique dans laquelle une feuille de salade fraîche est garnie de riz, d'accompagnements
          et de sauces adaptées au goût de chacun·e, puis consommée en une seule bouchée.
        </p>
      </div>

      <div class="specialties">
        <h3>Spécialités</h3>
        <p>Je propose des <strong>Buchim</strong> (crêpes aux légumes), des <strong>Jeon</strong> (galettes aux légumineuses et kimchi) et le <strong>Ssambol</strong>.</p>
        <p>Le Ssambol se compose de riz, 3 à 4 accompagnements et une salade. On peut les manger individuellement, ou mélanger tous les contenus et les manger ensemble, comme le bibimbap coréen.</p>
      </div>

      <div class="fermented">
        <h3>Aliments fermentés coréens</h3>
        <p>
          Je recherche et développe constamment des aliments végan coréens en utilisant des produits biologiques locaux pour
          atteindre l'autosuffisance en ingrédients alimentaires. Je prévois de produire des ingrédients pour mon propre usage
          ou les vendre aux restaurants à proximité.
        </p>
        <ul>
          <li><strong>장 — Jang :</strong> sauce fermentée à base de légumineuses.</li>
          <li><strong>김치 — Kimchi :</strong> aliment fermenté à base de chou pé-tsaï et radis blanc.</li>
          <li><strong>조청 — Jocheong :</strong> miel de riz fabriqué en fermentant du riz.</li>
          <li><strong>막걸리 — Makgeolli :</strong> alcool doux et laiteux (6,5–7°), issu d'une fermentation du riz.</li>
        </ul>
      </div>

      <div class="images">
        <img :src="img1" alt="plat coréen 1" />
        <img :src="img2" alt="plat coréen 2" />
        <img :src="img3" alt="carte" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.epicerie {
  padding: 3rem 1.5rem;
  background-color: var(--color-bg-light);
  color: var(--color-text-darker);
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.lead p {
  font-size: 1.05rem;
  margin-bottom: 1rem;
}

.ssam h2 {
  font-family: 'Borel', cursive;
  margin-top: 1.5rem;
  font-size: 1.5rem;
  color: var(--color-primary);
}

.specialties, .fermented {
  text-align: left;
  margin-top: 1rem;
}

.specialties h3, .fermented h3 {
  font-family: 'Borel', cursive;
  font-size: 1.3rem;
  color: var(--color-accent-red);
}

.specialties p, .fermented p {
  margin: 0.4rem 0;
  color: var(--color-text-dark);
}

.fermented ul {
  list-style: disc;
  margin-left: 1.25rem;
  color: var(--color-text-dark);
}

.images {
  display: flex;
  gap: 0.75rem;
  margin-top: 1.25rem;
  justify-content: center;
  flex-wrap: wrap;
}

.images img {
  width: 28%;
  min-width: 120px;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: 0 4px 10px rgba(16,24,40,0.06);
}

@media (max-width: 700px) {
  .images img { width: 48%; }
}

@media (max-width: 420px) {
  .images img { width: 100%; }
}
</style>
