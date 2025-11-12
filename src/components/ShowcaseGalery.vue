<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css/effect-cards';
import { Autoplay } from 'swiper/modules';

// Use import.meta.glob com a nova sintaxe
const images = Object.entries(
  import.meta.glob('/src/assets/img/nos/*.jpg', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)
  .sort((a, b) => a[0].localeCompare(b[0])) // Ordena os arquivos pelo nome
  .map(([, url]) => url); // Extraia os URLs das imagens

const swiperSettings = {
  slidesPerView: 1,
  modules: [Autoplay],
  loop: true,
  grabCursor: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
};
</script>

<template>
  <Swiper class="showcase__slides mySwiper" v-bind="swiperSettings">
    <SwiperSlide
      v-for="(image, index) in images"
      :key="`slide-${index}`"
      class="showcase__slide"
    >
      <div class="wp-img">
        <img
          :src="image"
          :alt="`Imagem ${index + 1}`"
          :decoding="index === 0 ? 'sync' : 'async'"
          :fetchpriority="index === 0 ? 'high' : 'low'"
        />
      </div>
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

.wp-img {
  max-height: 460px;
  max-width: 300px;
  min-height: 460px;
  min-width: 300px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: #f2f2f2;
  border-radius: 32px;
}

.wp-img img {
  object-fit: cover;
  max-height: 420px;
  max-width: 280px;
  border-radius: 8px;
}
</style>
