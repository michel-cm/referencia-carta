<template>
  <Transition
    name="common-modal"
    @before-enter="lockedBody"
    @after-leave="unlockedBody"
  >
    <div v-if="show" class="common-modal-wrapper">
      <div class="common-modal-wrapper-inner" @click.self.stop="$emit('close')">
        <slot />
      </div>
    </div>
  </Transition>
</template>

<script>
export default {
  name: 'ModalBase',
  props: {
    show: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    lockedBody() {
      document.body.classList.add('locked');
    },
    unlockedBody() {
      document.body.classList.remove('locked');
    },
  },
};
</script>

<style scoped>
.common-modal-wrapper {
  position: fixed;
  z-index: 999;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: #020202c9;
}
.common-modal-wrapper-inner {
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100%;
}
.common-modal-enter-active,
.common-modal-leave-active,
.common-modal-enter-active .common-modal-wrapper-inner,
.common-modal-leave-active .common-modal-wrapper-inner {
  transition: 200ms ease;
}
.common-modal-enter,
.common-modal-leave-to {
  opacity: 0;
}
.common-modal-enter .common-modal-wrapper-inner,
.common-modal-leave-to .common-modal-wrapper-inner {
  transform: translateY(-30px);
}
</style>
