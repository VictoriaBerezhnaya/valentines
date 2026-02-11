<script setup>
import lizardSound from '@/audio/tg4.ogg'
import soundIcon from '@/assets/sound.png'

function playSound() {
  const audio = new Audio(lizardSound)
  audio.play()
}
</script>

<template>
  <div class="heart-shape cursor-pointer heart-pulse" @click="playSound">
    <img 
      :src="soundIcon" 
      alt="Sound Icon"
      class="heart-icon"
    />
  </div>
</template>

<style scoped>
.heart-shape {
  position: relative;
  width: 240px;
  height: 240px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.2s;
  
}

/* Создание формы сердца через CSS */
.heart-shape:before,
.heart-shape:after {
  content: '';
  position: absolute;
  top: 0;
  width: 126px;
  height: 200px;
  background: #d389ae;
  border-radius: 126px 126px 0 0;
}

.heart-shape:before {
  left: 120px;
  transform: rotate(-45deg);
  transform-origin: 0 100%;
}

.heart-shape:after {
  left: 0;
  transform: rotate(45deg);
  transform-origin: 100% 100%;
}

.heart-icon {
  width: 80px;
  height: 80px;
  position: relative;
  z-index: 1;
  filter: brightness(0) invert(1); /* Делаем иконку белой */
  top: -22px;
}

.heart-shape:active {
  transform: scale(0.95);
}

/* Анимация пульсации */
.heart-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}
</style>