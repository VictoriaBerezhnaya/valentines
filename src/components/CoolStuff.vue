<script setup lang="ts">
import { ref } from 'vue'
import Terminal from './Terminal.vue'
import Lizzward from './Lizzward.vue'
import Lizzward1 from './Lizzward1.vue'
import Lizzward2 from './Lizzward2.vue'
import Lizzward3 from './Lizzward3.vue'
import Lizzward4 from './Lizzward4.vue'
import Lizzward5 from './Lizzward5.vue'
import Lizzward6 from './Lizzward6.vue'
import Lizzward7 from './Lizzward7.vue'
import Lizzward8 from './Lizzward8.vue'
import Lizzward9 from './Lizzward9.vue'
import Love from './Love.vue'

type DisplayComponent = 'text' | 'terminal' | 'lizzward' |'lizzward1' | 'lizzward2' | 'lizzward3' | 'lizzward4' | 'lizzward5' | 'lizzward6' | 'lizzward7' |'lizzward8' | 'lizzward9' |  'love'

const activeComponent = ref<DisplayComponent>('text')

function toggleComponent(component: DisplayComponent) {
    activeComponent.value = activeComponent.value === component ? 'text' : component
    
    // Скролл вверх после изменения компонента
    scrollToTop()
}

function scrollToTop() {
    // Плавный скролл к верху страницы
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
    
    // Альтернативный вариант - скролл к элементу с текстом/компонентом
    // const mainBlock = document.querySelector('.main-block')
    // if (mainBlock) {
    //     mainBlock.scrollIntoView({ behavior: 'smooth' })
    // }
}
</script>

<template>
    <div class="flex justify-center main-block">
        <div
            class=" flex flex-wrap justify-center items-center font-vt323 text-3xl text-white select-none  w-10/12 gap-12 p-8 block">
            <!-- Изменено: gap-12 вместо gap-20 -->

            <div class="rainbow h-fit w-11/12 flex justify-center items-center text-8xl ">
                <h1 v-if="activeComponent === 'text'">[Нажми на картинку и послушай]</h1>
                <Terminal v-else-if="activeComponent === 'terminal'" />
                <Lizzward v-else-if="activeComponent === 'lizzward'" />
                <Lizzward1 v-else-if="activeComponent === 'lizzward1'" />
                <Lizzward2 v-else-if="activeComponent === 'lizzward2'" />
                <Lizzward3 v-else-if="activeComponent === 'lizzward3'" />
                <Lizzward4 v-else-if="activeComponent === 'lizzward4'" />
                <Lizzward5 v-else-if="activeComponent === 'lizzward5'" />
                <Lizzward6 v-else-if="activeComponent === 'lizzward6'" />
                <Lizzward7 v-else-if="activeComponent === 'lizzward7'" />
                <Lizzward8 v-else-if="activeComponent === 'lizzward8'" />
                <Lizzward9 v-else-if="activeComponent === 'lizzward9'" />
                <Love v-else-if="activeComponent === 'love'" />
            </div>

            <!-- Остальная часть template без изменений -->
            <div class="item item0" @click="toggleComponent('lizzward')">
            </div>

            <div class="item item1" @click="toggleComponent('lizzward1')">
            </div>
            <div class="item item2" @click="toggleComponent('lizzward2')">
            </div>
            <div class="item item3" @click="toggleComponent('lizzward3')">
            </div>
            <div class="item item4" @click="toggleComponent('lizzward4')">
            </div>
            <div class="item item5" @click="toggleComponent('lizzward5')">
            </div>
            <div class="item item6" @click="toggleComponent('lizzward6')">
            </div>
            <div class="item item7" @click="toggleComponent('lizzward7')">
            </div>
            <div class="item item8" @click="toggleComponent('lizzward8')">
            </div>
             <div class="item item9" @click="toggleComponent('lizzward9')">
            </div>
            <div class="item item-last " @click="toggleComponent('love')">
                <h1>Сыграем ?</h1>
            </div>
        </div>
    </div>
</template>

<style lang="css" scoped>
.item0 {
    background-image: url(/src/assets/liz0.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item1 {
    background-image: url(/src/assets/liz1.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item2 {
    background-image: url(/src/assets/liz2.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item3 {
    background-image: url(/src/assets/liz3.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item4 {
    background-image: url(/src/assets/liz4.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item5 {
    background-image: url(/src/assets/liz5.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item6 {
    background-image: url(/src/assets/liz6.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item7 {
    background-image: url(/src/assets/liz7.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item8 {
    background-image: url(/src/assets/liz8.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item9 {
    background-image: url(/src/assets/liz9.png);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
}
.item-last {
    margin-bottom: 2rem; /* Больше отступ для последней карточки */
    font-family: 'CorrectionBrush', cursive, sans-serif;
    color: rgb(209, 114, 215);
}
/* Увеличиваем карточки еще больше - h-64 вместо h-56, w-5/12 остается */
.item {
    @apply h-64 w-5/12 bg-gray-900 text-5xl flex justify-center items-center rounded-md transition-transform duration-300;
    /* h-64 = 16rem (256px) - еще больше чем в варианте 2 */
    /* w-5/12 = 41.666% */
    margin: 0.25rem; /* Немного уменьшаем margin */
}

/* Для меньших экранов адаптивность */
@media (max-width: 1024px) {
    .item {
        @apply w-11/12 h-56; /* На планшетах почти на всю ширину, высоту немного уменьшаем */
        margin: 0.5rem auto; /* Центрируем */
    }
}

/* Для очень маленьких экранов */
@media (max-width: 640px) {
    .item {
        @apply w-full h-48; /* На мобильных полная ширина, высота поменьше */
    }
}
.item:hover {
     transform: scale(1.08); /* Вместо scale-125 (1.25) */
    @apply transition-transform duration-300;
}

.rainbow {
    animation: rainbow 2.5s linear infinite;
}
.text-8xl{
      font-family: 'CorrectionBrush', cursive, sans-serif;
      font-size: 60px;
}
@keyframes rainbow {
    0%, 100% { color: rgb(255, 0, 0); }
    8% { color: rgb(255, 127, 0); }
    16% { color: rgb(255, 255, 0); }
    25% { color: rgb(127, 255, 0); }
    33% { color: rgb(0, 255, 0); }
    41% { color: rgb(0, 255, 127); }
    50% { color: rgb(0, 255, 255); }
    58% { color: rgb(0, 127, 255); }
    66% { color: rgb(0, 0, 255); }
    75% { color: rgb(127, 0, 255); }
    83% { color: rgb(255, 0, 255); }
    91% { color: rgb(255, 0, 127); }
}
</style>