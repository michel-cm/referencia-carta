<script setup>
import ShowcaseGalery from '@/components/ShowcaseGalery.vue';
import TimerTogether from '@/components/TimerTogether.vue';
</script>

<template>
  <main>
    <ShowcaseGalery />
    <p class="together">Juntos</p>
    <TimerTogether startDate="2019-02-27" />
  </main>
</template>

<style scoped>
.together {
  font-size: 14px;
  color: #ffffffbd;
}
main {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding: 16px;
  min-height: 100dvh;
}
</style>
