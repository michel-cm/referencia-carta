<script setup>
import HeartLoader from '@/components/HeartLoader.vue';
import ShowcaseGalery from '@/components/ShowcaseGalery.vue';
import TimerTogether from '@/components/TimerTogether.vue';
</script>

<template>
  <main>
    <ShowcaseGalery class="galery" />
    <h3>Michel e Jennifer</h3>
    <p class="together">Juntos há</p>
    <TimerTogether class="timer" startDate="2019-02-27" />
    <HeartLoader class="loader-h" size="80" />
  </main>
</template>

<style scoped>
main {
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 16px;
  min-height: 100dvh;
}

.galery {
  margin-bottom: 24px;
}

.together {
  font-size: 14px;
  color: #ffffffbd;
  margin: 4px 0 8px 0;
}

h3 {
  color: #d83129;
}

.timer {
  margin-bottom: 20px;
}
</style>
