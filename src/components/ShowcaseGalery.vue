<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';

const imageCount = 14;

const images = Array.from({ length: imageCount }, (_, i) => {
  return `/src/assets/img/nos/${String(i + 1).padStart(2, '0')}.jpg`;
});
</script>

<template>
  <Swiper class="showcase__slides" :modules="[Navigation]" navigation loop>
    <SwiperSlide
      v-for="(image, index) in images"
      :key="`slide-${index}`"
      class="showcase__slide"
    >
      <img :src="image" :alt="`Imagem ${index + 1}`" />
    </SwiperSlide>
  </Swiper>
</template>

<style scoped>
.showcase__slides {
  width: 100%;
  height: 100%;
}

.showcase__slide {
  display: flex;
  justify-content: center;
}

.showcase__slide img {
  object-fit: contain;
  max-height: 420px;
  max-width: 280px;
  border-radius: 8px;
}
</style>

<style>
/* SWIPER */
.showcase__slides .swiper-button-next::after,
.showcase__slides .swiper-button-prev::after {
  color: #f2f2f2;
  font-size: 18px !important;
}

.showcase__slides .swiper-button-next,
.showcase__slides .swiper-button-prev {
  top: 50%;
}
</style>
