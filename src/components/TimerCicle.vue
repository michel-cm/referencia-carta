<template>
  <div>
    <div v-if="timeRemaining > 0">
      <p>{{ formattedTime }}</p>
    </div>
    <div v-else>
      <p>Tempo esgotado!</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, computed } from 'vue';

export default {
  name: 'CountdownTimer',
  props: {
    targetDate: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const timeRemaining = ref(0);
    let intervalId = null;

    const calculateTimeRemaining = () => {
      const targetTime = new Date(props.targetDate);
      if (isNaN(targetTime.getTime())) {
        console.error('Formato de data inválido:', props.targetDate);
        timeRemaining.value = 0;
        return;
      }
      const currentTime = new Date().getTime();
      timeRemaining.value = Math.max(0, targetTime.getTime() - currentTime);
    };

    const formattedTime = computed(() => {
      const totalSeconds = Math.floor(timeRemaining.value / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    });

    onMounted(() => {
      calculateTimeRemaining();
      intervalId = setInterval(calculateTimeRemaining, 1000);
    });

    onUnmounted(() => {
      if (intervalId) clearInterval(intervalId);
    });

    return {
      timeRemaining,
      formattedTime,
    };
  },
};
</script>

<style scoped>
p {
  font-size: 1.5rem;
  font-weight: bold;
}
</style>
