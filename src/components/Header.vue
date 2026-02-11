<script setup lang="ts">
import { ref, computed } from "vue";
import Home from "./Home.vue";
import Cool from "./CoolStuff.vue";
import Social from "./Social.vue";
import Idk from "./Idk.vue";

const routes = {
  "/": Home,
  "/cool": Cool,
  "/social": Social,
  "/idk": Idk
};

const navigate = (path: string) => {
  window.location.hash = path;
  currentPath.value = path;
};

const currentPath = ref(window.location.hash.slice(1) || "/");

window.addEventListener("hashchange", () => {
  currentPath.value = window.location.hash.slice(1) || "/";
});

const currentView = computed(() => {
  return routes[currentPath.value] || Home;
});

</script>

<template>
  <div class="select-none flex justify-center text-white relative">
    <div class="flex gap-5 p-10 text-4xl drop-shadow-2xl font-vt323">
      <span 
        @click="navigate('/')" 
        class="nav-item heart-bg" 
        :class="{ 'active': currentPath === '/' }"
      >
        Главная
      </span>
      
      <span 
        @click="navigate('/cool')" 
        class="nav-item heart-bg" 
        :class="{ 'active': currentPath === '/cool' }"
      >
        Любовь
      </span>
      
      <span 
        @click="navigate('/idk')" 
        class="nav-item heart-bg" 
        :class="{ 'active': currentPath === '/idk' }"
      >
        <!-- Можно добавить текст или оставить пустым -->
      </span>
    </div>
  </div>

  <component :is="currentView" />
</template>
<style scoped>
.nav-item {
  @apply relative cursor-pointer transition duration-200 p-4;
}

/* Стиль для сердечка-фона */
.heart-bg {
  @apply relative z-10;
}

.heart-bg::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: calc(100% + 40px);
  height: calc(100% + 20px);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff4081'%3E%3Cpath d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'/%3E%3C/svg%3E");
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: -1;
  opacity: 0;
  transition: all 0.3s ease;
}

/* Эффекты при наведении */
.heart-bg:hover::before {
  opacity: 0.3;
}

.active.heart-bg::before {
  opacity: 0.5;
  animation: heartbeat 1.5s ease-in-out infinite;
}

/* Анимация биения сердца */
@keyframes heartbeat {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
  }
  25% {
    transform: translate(-50%, -50%) scale(1.05);
  }
  50% {
    transform: translate(-50%, -50%) scale(1);
  }
  75% {
    transform: translate(-50%, -50%) scale(1.03);
  }
}

/* Подчеркивание (оставляем ваше оригинальное) */
.nav-item::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: 2px;
  background-color: white;
  transform: scaleX(0);
  transition: transform 0.3s ease-in-out;
  z-index: 1;
}

.nav-item:hover::after {
  transform: scaleX(1);
}

.active::after {
  transform: scaleX(1);
}
.nav-item{

}

.nav-item {
  @apply relative cursor-pointer transition duration-200;
}

.nav-item {
  @apply relative after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:w-full after:h-[2px] after:bg-white after:scale-x-0 after:transition-transform after:duration-300 after:ease-in-out;
}

.nav-item:hover::after {
  @apply scale-x-100;
}

.active::after {
  @apply scale-x-100;
}
.nav-item {
  font-family: 'CorrectionBrush', cursive, sans-serif;
}
</style>
