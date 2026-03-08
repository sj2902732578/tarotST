<template>
  <div class="card-description-container">
    <h3>{{ card.name }}</h3>
    <p class="card-meaning">{{ card.meaning }}</p>
    <p class="card-description">{{ card.description }}</p>
  </div>
</template>

<script>
export default {
  name: 'CardDescription',
  props: {
    card: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.card-description-container {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 1.5rem;
  margin: 1.5rem 0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.card-description-container h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: bold;
}

.card-meaning {
  font-size: 1rem;
  line-height: 1.3;
  margin-bottom: 1rem;
  font-style: italic;
  color: #666;
}

.card-description {
  font-size: 0.9rem;
  line-height: 1.4;
  color: #444;
  text-align: left;
}
</style>