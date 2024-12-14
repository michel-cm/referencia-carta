<script setup>
import HeartLoader from '@/components/HeartLoader.vue';
import ModalBase from '@/components/ModalBase.vue';
import ShowcaseGalery from '@/components/ShowcaseGalery.vue';
import TimerTogether from '@/components/TimerTogether.vue';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { Label, PinInputInput, PinInputRoot } from 'radix-vue';

const value = ref([]);
const isPinCorrect = ref(false); // Flag para verificar se o PIN está correto

// Função chamada quando o PIN é completado
function handleComplete(e) {
  const pin = e.join(''); // Junta todos os caracteres do PIN inserido
  const correctPin = '270219'; // PIN correto

  if (pin === correctPin) {
    isPinCorrect.value = true;
    // Armazenar o PIN no localStorage para que o usuário não precise digitar novamente
    localStorage.setItem('pin', correctPin);
  } else {
    alert('PIN incorreto!');
  }
}

const modalMessageIsOpen = ref(false);

const openModal = () => {
  modalMessageIsOpen.value = true;
  window.history.pushState({ modalOpen: true }, '', '#modal');
};

const closeModal = () => {
  modalMessageIsOpen.value = false;
  window.history.replaceState({}, document.title, window.location.pathname);
};

onMounted(() => {
  window.addEventListener('popstate', handlePopState);
  if (window.location.hash === '#modal') {
    modalMessageIsOpen.value = true;
  }

  // Verifica se o PIN já foi salvo no localStorage
  if (localStorage.getItem('pin') === '270219') {
    isPinCorrect.value = true;
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('popstate', handlePopState);
});

const handlePopState = event => {
  if (!event.state || !event.state.modalOpen) {
    closeModal();
  }
};
</script>

<template>
  <main>
    <div v-if="!isPinCorrect" class="pin">
      <Label for="pin-input" class="Text">Digite a senha:</Label>
      <PinInputRoot
        id="pin-input"
        v-model="value"
        class="PinInputRoot"
        @complete="handleComplete"
        type="number"
      >
        <PinInputInput
          v-for="(id, index) in 6"
          :key="id"
          :index="index"
          placeholder="○"
          class="PinInputInput"
        />
      </PinInputRoot>
    </div>

    <template v-else>
      <!-- Content after PIN is correct -->
      <ShowcaseGalery class="galery" />
      <h3>Michel e Jennifer</h3>
      <p class="together">Juntos há</p>
      <TimerTogether class="timer" startDate="2019-02-27" />
      <HeartLoader class="loader-h" size="80" />

      <div class="diver" />

      <div class="msgs">
        <p class="1">
          Todos os dias agradeço por ter você ao meu lado, obrigado por ser
          minha melhor amiga, minha confidente, minha minha paz e o amor da
          minha vida ❤️
        </p>
        <p>Clique para abrir sua carta.</p>
        <button @click="openModal" class="image-container">
          <img
            src="@/assets/img/carta-de-amor.png"
            alt="Carta de amor"
            class="swing-image"
          />
        </button>
      </div>

      <div class="video-container">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/T_TFdK-FjKI?si=D2vN5PLpi4cBaXfO"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>

      <ModalBase :show="modalMessageIsOpen" @close="closeModal">
        <div class="modal-content">
          <b>Meu amor Jennifer</b>
          <p>
            Gatinha quero que saiba o quanto você significa e é importante para
            mim, meu maior tesouro, é impressionante como você consegue me fazer
            sentir uma alegria apenas pela sua presença.
          </p>
          <p>
            Tenho orgulho de estar ao seu lado e de ver o ser incrível que você
            é, e o quanto ainda irá conquistar, eu te amo por quem você é e por
            quem você me faz ser.
          </p>
          <p>
            Você me inspira a ser a melhor versão de mim mesmo, não importa o
            que o futuro nos reserve, sempre estarei aqui para te apoiar, para
            te fazer sorrir e para te amar.
          </p>
          <p>
            Você é a pessoa com quem eu quero passar todos os meus dias, seja em
            momentos de alegria ou superando as dificuldades juntos.
          </p>
          <p>
            Obrigado por ser quem você é, por me fazer sentir especial e por me
            dar o privilégio de compartilhar minha vida com você.
          </p>
          <p>
            espero que eu consiga expressar um pouco o quanto você é importante
            para mim, você é tudo o que eu poderia querer, nada nesta vida me
            faz tão feliz do que ter você ao meu lado.
          </p>
          <p>
            Amar é uma decisão, e eu decidi te amar até o fim, para a mulher
            mais linda do mundo, estou muito feliz por conseguirmos amadurecer
            sobre muitas coisas, inclusive sobre nosso relacionamento.
          </p>

          <p>
            Que bom que a gente se encontrou ... <br />
            eu ter achado a pessoa que eu quero irritar para o resto da minha
            vida, minha princesa!
          </p>
          <p>
            <b>Para sempre vou te amar &#10084; &#10084; &#10084;</b>
          </p>
          <p>14/12/2024</p>
        </div>
      </ModalBase>
    </template>
  </main>
</template>

<style scoped>
main {
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 32px 16px;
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
  margin-bottom: 16px;
}

.loader-h {
  margin-bottom: 32px;
}

.msgs {
  margin-top: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;
  gap: 16px;
}

.msgs p {
  font-size: 14px;
  padding: 0 12px;
  line-height: 20px;
}

.image-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.swing-image {
  width: 120px;
  animation: swing 1.8s ease-in-out infinite;
}

@keyframes swing {
  0% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(3deg); /* Inclinação para um lado */
  }
  50% {
    transform: rotate(0deg); /* Volta ao centro */
  }
  75% {
    transform: rotate(-3deg); /* Inclinação para o outro lado */
  }
  100% {
    transform: rotate(0deg); /* Volta ao centro */
  }
}

.video-container {
  margin: 48px auto;
}

iframe {
  max-width: 360px;
  border-radius: 8px;
}

/* MODAL */
.modal-content {
  background: #d83129;
  border-radius: 8px;
  padding: 24px 16px;
  text-align: center;
  font-size: 14px;
  max-height: 55vh;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  gap: 12px;
}

.modal-content b {
  font-size: 15px;
  margin-bottom: 8px;
}
.modal-content p {
  line-height: 22px;
  font-size: 14px;
  font-weight: 400;
}
</style>

<style>
.modal-content::-webkit-scrollbar {
  width: 4px;
  margin: 8px 0;
}
.modal-content::-webkit-scrollbar-track {
  background-color: #969292;
  border-radius: 4px;
}
.modal-content::-webkit-scrollbar-thumb {
  background-color: #fff;
  border-radius: 4px;
}

/* PIN */
.pin {
  height: calc(100dvh - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 12px;
}

.pin label {
  font-size: 14px;
}

.PinInputInput {
  text-align: center;
  font-size: 15px;
  line-height: 1;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  width: 2.5rem;
  border-radius: 0.25rem;
  transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: none;
}

.PinInputInput:disabled {
  opacity: 0.5;
}

.PinInputRoot {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.25rem;
  color: rgb(255 255 255);
  border: transparent;
}
</style>
