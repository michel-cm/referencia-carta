<script setup>
import { RouterView } from 'vue-router';
import { useScrollStore } from '@/stores/useScrollStore';

useScrollStore();
</script>

<template>
  <RouterView />
</template>
