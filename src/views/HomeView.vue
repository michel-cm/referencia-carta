<script setup>
import HeartLoader from '@/components/HeartLoader.vue';
import ModalBase from '@/components/ModalBase.vue';
import ShowcaseGalery from '@/components/ShowcaseGalery.vue';
import TimerTogether from '@/components/TimerTogether.vue';
import { ref } from 'vue';

const modalMessageIsOpen = ref(false);
</script>

<template>
  <main>
    <ShowcaseGalery class="galery" />
    <h3>Michel e Jennifer</h3>
    <p class="together">Juntos há</p>
    <TimerTogether class="timer" startDate="2019-02-27" />
    <HeartLoader class="loader-h" size="80" />

    <div class="msgs">
      <p class="1">
        Todos os dias agradeço por ter você ao meu lado, obrigado por ser minha
        melhor amiga, minha confidente, minha minha paz e o amor da minha vida,
      </p>
      <p>Clique para abrir sua carta.</p>
      <button @click="modalMessageIsOpen = true" class="image-container">
        <img
          src="@/assets/img/carta-de-amor.png"
          alt="Carta de amor"
          class="swing-image"
        />
      </button>
    </div>

    <ModalBase :show="modalMessageIsOpen" @close="modalMessageIsOpen = false">
      <div class="modal-content">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam at
          magnam vitae itaque aut dolorem aspernatur eaque quaerat molestias
          ratione expedita natus, ipsam delectus vel temporibus repudiandae
          consectetur quasi sit nihil id corrupti commodi? Quibusdam nostrum
          optio omnis modi voluptates mollitia quidem iure quod nesciunt eius
          hic architecto aut dicta, at amet eaque doloremque rem expedita.
          Quibusdam magnam suscipit consequatur tempore repellendus voluptas,
          sed quae facilis impedit! Veritatis minus sit et eaque eveniet
          delectus laborum consectetur maxime ducimus ex vel dolorem, libero
          corporis possimus excepturi perferendis quidem expedita. Sit debitis
          perspiciatis, adipisci laudantium aliquam laborum! Reiciendis,
          exercitationem facilis. Nostrum, corporis dignissimos! Dicta illo
          perspiciatis tenetur voluptatem sequi tempore quae, totam modi esse et
          facere est doloremque aut impedit non maxime iste debitis sunt
          corporis porro! Nam ab ullam qui similique temporibus, ducimus,
          repellat quia quam cum dolorum optio sed ut dolores, possimus eveniet?
          Ullam numquam cupiditate maiores recusandae, aliquid laboriosam!
          facere est doloremque aut impedit non maxime iste debitis sunt
          corporis porro! Nam ab ullam qui similique temporibus, ducimus,
          repellat quia quam cum dolorum optio sed ut dolores, possimus eveniet?
          Ullam numquam cupiditate maiores recusandae, aliquid laboriosam!
        </p>
      </div>
    </ModalBase>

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
  height: 100%;
  max-height: 50%;
  overflow: auto;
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
</style>
