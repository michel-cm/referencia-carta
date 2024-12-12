<script setup>
import HeartLoader from '@/components/HeartLoader.vue';
import IconSupport from '@/components/icons/IconSupport.vue';
import TimerCicle from '@/components/TimerCicle.vue';
</script>

<template>
  <main>
    <HeartLoader />
    <TimerCicle targetDate="2024-12-14T15:00:00" />
    <p class="message">
      "Amor, estou criando algo especial para nós! 💕 <br />
      Pensei nisso como uma forma diferente e especial para nos conectar ainda
      mais.A minha ideia é que seja algo que simbolize o quanto quero estar
      sempre perto de você, mesmo nos detalhes. Espero que você goste. <br />
      Te amo! ❤️"
    </p>
  </main>
</template>

<style scoped>
main {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 32px;
  padding: 16px;
  min-height: 100vh;
}
.message {
  line-height: 24px;
  font-weight: 400;
  text-align: center;
  font-size: 14px;
  margin-top: -12px;
}
</style>
