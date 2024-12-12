<template>
  <div class="logo-loader">
    <div
      v-for="(_, index) in 3"
      :key="`image-logo-loader-${index}`"
      class="logo-loader__image-wrapper"
      :class="[`logo-loader__image-wrapper-${index}`]"
      :style="`--size_logo: ${size}px`"
    >
      <img
        loading="lazy"
        src="@/assets/img/coracao.png"
        :width="size"
        :height="size"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: 'CommonLogoLoader',
  props: {
    size: {
      type: Number,
      default: 160,
    },
  },
};
</script>

<style scoped>
.logo-loader {
  position: relative;
  max-width: fit-content;
}
.logo-loader__image-wrapper {
  min-width: var(--size_logo);
  max-width: var(--size_logo);
  aspect-ratio: 1 / 1;
}
.logo-loader__image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.logo-loader__image-wrapper-0 {
  position: relative;
  z-index: 1;
}

/* LOGO LOADER: IMAGENS QUE GERAM O EFEITO DE SOMBRA */
.logo-loader__image-wrapper-1,
.logo-loader__image-wrapper-2 {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.logo-loader__image-wrapper-1 {
  animation: pulse infinite 2s;
}
.logo-loader__image-wrapper-2 {
  animation: pulse infinite 2s 0.5s;
}
@keyframes pulse {
  from {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.8;
  }
  to {
    transform: translate(-50%, -50%) scale(1.5);
    opacity: 0;
  }
}
</style>
