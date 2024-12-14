<script>
import { ref, computed, onMounted, onUnmounted } from 'vue';

export default {
  name: 'TimeTogether',
  props: {
    startDate: {
      type: String, // Espera-se uma data no formato "YYYY-MM-DD"
      required: true,
    },
  },
  setup(props) {
    const elapsedTime = ref({
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });

    const calculateElapsedTime = () => {
      const start = new Date(props.startDate);
      const now = new Date();

      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      let hours = now.getHours() - start.getHours();
      let minutes = now.getMinutes() - start.getMinutes();
      let seconds = now.getSeconds() - start.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      elapsedTime.value = { years, months, days, hours, minutes, seconds };
    };

    let interval = null;

    onMounted(() => {
      calculateElapsedTime(); // Calcula imediatamente ao montar
      interval = setInterval(calculateElapsedTime, 1000); // Atualiza a cada segundo
    });

    onUnmounted(() => {
      clearInterval(interval);
    });

    return { elapsedTime };
  },
};
</script>

<template>
  <div>
    <p>
      {{ elapsedTime.years }} anos, {{ elapsedTime.months }} meses,
      {{ elapsedTime.days }} dias,<br />
      {{ elapsedTime.hours }} horas, {{ elapsedTime.minutes }} minutos e
      {{ elapsedTime.seconds }} segundos.
    </p>
  </div>
</template>

<style scoped>
p {
  font-size: 14px;
  text-align: center;
}
</style>
