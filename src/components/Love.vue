<script setup>
import { ref, computed } from "vue";

const noButtonTransform = ref("");
const yesButtonScale = ref(1);
const coolean = ref(true);
const emojis = ref([]);

// Больше разнообразных эмодзи
const emojiList = ["💖", "💕", "❤️", "🥰", "😍", "💘", "💓", "💝", "💞", "✨", 
                   "🌟", "🎉", "🎊", "💌", "💋", "🌸", "🌹", "💐", "🌷", "💎"];

function moveNoButton() {
    const x = Math.floor(Math.random() * 500);
    const y = Math.floor(Math.random() * 200);
    noButtonTransform.value = `translate(${x}px, ${y}px)`;
    yesButtonScale.value *= 1.2;
}

function sayYes() {
    coolean.value = false;
    startEmojiRain();
}

function startEmojiRain() {
    // Создаем больше эмодзи для интенсивного эффекта
    for (let i = 0; i < 100; i++) {
        createEmoji(i);
    }
    
    // Продолжаем добавлять эмодзи каждые 200мс для непрерывного эффекта
    const interval = setInterval(() => {
        for (let i = 0; i < 10; i++) {
            createEmoji();
        }
    }, 200);
    
    // Останавливаем через 5 секунд
    setTimeout(() => {
        clearInterval(interval);
    }, 5000);
}

function createEmoji(delayIndex = 0) {
    // Минимальная задержка для быстрого старта
    setTimeout(() => {
        const sway = Math.random() * 100 - 50; // Боковое движение
        const emoji = {
            id: Date.now() + Math.random(),
            content: emojiList[Math.floor(Math.random() * emojiList.length)],
            left: Math.random() * 100, // 0-100% ширины экрана
            size: 15 + Math.random() * 25, // Размер от 15 до 40px
            duration: 0.8 + Math.random() * 1.5, // Быстрая анимация: 0.8-2.3 секунды
            delay: Math.random() * 0.3, // Минимальная задержка
            rotation: Math.random() * 360, // Случайный начальный поворот
            sway: sway,
            opacity: 0.7 + Math.random() * 0.3, // Разная прозрачность
            // Добавляем CSS переменные для использования в стилях
            cssVars: {
                '--emoji-sway': `${sway}px`,
                '--emoji-opacity': 0.7 + Math.random() * 0.3
            }
        };
        
        emojis.value.push(emoji);
        
        // Удаляем эмодзи через время, достаточное для анимации
        setTimeout(() => {
            emojis.value = emojis.value.filter(e => e.id !== emoji.id);
        }, (emoji.duration + emoji.delay) * 1000 + 1000);
    }, delayIndex * 10); // Очень маленький интервал для одновременного появления
}
</script>

<template>
    <div class="h-[45rem] w-screen bg-white flex items-center justify-center flex-col overflow-hidden relative">
        <!-- Падающие эмодзи - теперь их много и они покрывают весь экран -->
        <div 
            v-for="emoji in emojis" 
            :key="emoji.id"
            class="absolute top-0 pointer-events-none z-20"
            :style="{
                left: `${emoji.left}vw`,
                fontSize: `${emoji.size}px`,
                animation: `fall ${emoji.duration}s linear ${emoji.delay}s forwards`,
                transform: `rotate(${emoji.rotation}deg)`,
                opacity: emoji.opacity,
                textShadow: '0 0 10px rgba(255,255,255,0.8)',
                '--emoji-sway': `${emoji.sway}px`
            }"
        >
            {{ emoji.content }}
        </div>

        <div v-if="coolean" class="flex items-center justify-center flex-col z-30">
            <img 
                src="https://gifdb.com/images/high/cute-love-swirl-around-cat-9c27zdppmrnmzx4c.gif"
                class="w-60 h-60" 
            />
            <div class="text-black text-5xl font-serif flex gap-5 flex-col items-center">
                <h1 class="text-center">Ты будешь моей валентинкой?</h1>
                <div class="flex flex-row text-4xl gap-20 mt-4">
                    <button 
                        class="bg-green-500 px-8 py-3 rounded-lg relative z-10 hover:bg-green-600 transition-all 
                               hover:scale-105 active:scale-95 shadow-lg"
                        :style="{ 
                            transform: `scale(${yesButtonScale})`, 
                            transition: 'transform 0.3s ease' 
                        }"
                        @click="sayYes"
                    >
                        <span class="text-white font-bold">ДЯ</span>
                    </button>

                    <button 
                        class="bg-red-600 px-8 py-3 rounded-lg relative z-0 hover:bg-red-700 transition-all 
                               shadow-lg"
                        :style="{ 
                            transform: noButtonTransform, 
                            transition: 'transform 0.2s ease' 
                        }"
                        @mouseover="moveNoButton" 
                        @click="moveNoButton"
                    >
                        <span class="text-white font-bold">нет</span>
                    </button>
                </div>
            </div>
        </div>
        
        <div v-else class="flex justify-center items-center flex-col relative z-30">
            <img 
                src="https://i.pinimg.com/originals/2f/82/bb/2f82bb5524663e046922d08a1cdb2ddd.gif"
                class="z-30"
            >
            <h1 class="text-6xl font-bold text-pink-600 mt-4 z-30 animate-pulse">
                УРАААА! 💖
            </h1>
            <p class="text-2xl text-gray-600 mt-2 z-30">Люблю! 🥰</p>
        </div>
    </div>
</template>

<style scoped>
/* Быстрая анимация падения с боковым движением */
@keyframes fall {
    0% {
        transform: translateY(-50px) translateX(0) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: var(--emoji-opacity, 1);
    }
    100% {
        transform: translateY(50rem) translateX(var(--emoji-sway, 0px)) rotate(720deg);
        opacity: 0;
    }
}

/* Анимация для текста YAAY */
@keyframes pulse {
    0%, 100% { 
        transform: scale(1); 
    }
    50% { 
        transform: scale(1.05); 
    }
}

.animate-pulse {
    animation: pulse 1.5s ease-in-out infinite;
}

/* Убедимся, что эмодзи покрывают весь экран */
:deep(.absolute) {
    width: 100%;
    pointer-events: none;
}
.text-center, .text-white{
    font-family: 'CorrectionBrush', cursive, sans-serif;
}
</style>