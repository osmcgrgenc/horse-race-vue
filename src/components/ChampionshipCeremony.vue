<template>
  <div v-if="champion" class="ceremony-overlay" @click="close" role="dialog" aria-modal="true" aria-labelledby="ceremony-title">
    <div class="ceremony-content glass p-10 max-w-lg w-full text-center relative overflow-hidden animate-ceremony" aria-live="assertive">
      <!-- Confetti simulated with CSS -->
      <div class="confetti-container" aria-hidden="true">
        <div v-for="i in 20" :key="i" class="confetti" :style="confettiStyle(i)"></div>
      </div>

      <div class="mb-8">
        <div class="w-32 h-32 mx-auto bg-accent/20 rounded-full flex items-center justify-center relative mb-4" aria-hidden="true">
           <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
           <div class="absolute -top-2 -right-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center font-black text-primary-bg text-xl border-4 border-primary-bg">
             #1
           </div>
        </div>
        <h2 id="ceremony-title" class="text-sm font-black text-accent uppercase tracking-[0.4em] mb-2">Grand Championship</h2>
        <h1 class="text-5xl font-black text-white mb-2 uppercase">{{ champion.name.split(' (')[0] }}</h1>
        <p class="text-secondary font-bold text-lg">OFFICIAL WINNER</p>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-8">
        <div class="p-4 bg-white/5 rounded-2xl">
          <p class="text-[10px] text-secondary uppercase font-black tracking-widest mb-1">Total Points</p>
          <p class="text-3xl font-black text-white italic">{{ champion.points }}</p>
        </div>
        <div class="p-4 bg-white/5 rounded-2xl">
          <p class="text-[10px] text-secondary uppercase font-black tracking-widest mb-1">Horse ID</p>
          <p class="text-3xl font-black text-white italic">#{{ champion.id }}</p>
        </div>
      </div>

      <button @click="resetGame" class="w-full btn-primary-large justify-center py-4 text-sm tracking-widest font-black" aria-label="Start a new season and reset championship">
        START NEW SEASON
      </button>

      <p class="mt-4 text-[10px] text-secondary/40 font-bold uppercase tracking-widest">The champion will be remembered in the stables forever</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const results = computed(() => store.state.results);
const isComplete = computed(() => results.value.length === 6);
const isDismissed = ref(false);

const champion = computed(() => {
  if (!isComplete.value || isDismissed.value) return null;
  return [...store.state.horses].sort((a, b) => b.points - a.points)[0];
});

const close = () => {
  isDismissed.value = true;
};

const resetGame = () => {
  window.location.reload(); // Simple reset for now or call a Reset Game action
};

watch(isComplete, (complete) => {
  if (!complete) {
    isDismissed.value = false;
  }
});

const confettiStyle = (i) => {
  const colors = ['#38bdf8', '#fbbf24', '#f472b6', '#4ade80', '#ffffff'];
  return {
    left: Math.random() * 100 + '%',
    animationDelay: Math.random() * 3 + 's',
    backgroundColor: colors[Math.floor(Math.random() * colors.length)],
    width: (Math.random() * 8 + 4) + 'px',
    height: (Math.random() * 8 + 4) + 'px',
    rotate: (Math.random() * 360) + 'deg'
  }
};
</script>

<style scoped>
.ceremony-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ceremony-content {
  box-shadow: 0 0 100px rgba(56, 189, 248, 0.3);
  border: 1px solid rgba(56, 189, 248, 0.2);
}

.animate-ceremony {
  animation: slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(50px) scale(0.9); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.confetti-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.confetti {
  position: absolute;
  top: -20px;
  animation: fall 3s linear infinite;
  border-radius: 2px;
}

@keyframes fall {
  to { transform: translateY(600px) rotate(720deg); }
}
</style>
