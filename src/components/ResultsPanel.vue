<template>
  <section class="results-panel glass p-4 flex flex-col h-full overflow-hidden" aria-labelledby="results-title">
    <div class="flex items-center justify-between mb-4">
      <h3 id="results-title" class="text-sm font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
        Champion Podium
      </h3>
    </div>

    <div v-if="results.length" class="space-y-4 overflow-y-auto pr-1" aria-live="polite">
      <div 
        v-for="(roundResult, index) in results.slice().reverse()" 
        :key="roundResult.round" 
        class="round-result-card bg-white/5 rounded-2xl p-3 border border-white/5 stagger-fade-in"
        :style="{ animationDelay: (index * 0.1) + 's' }"
      >
        <div class="flex justify-between items-center mb-3">
           <h4 class="text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">Round {{ roundResult.round }} Winners</h4>
        </div>
        
        <div class="space-y-2">
          <div 
            v-for="(horse, horseIdx) in roundResult.results.slice(0, 3)" 
            :key="horse.horseId"
            class="flex items-center justify-between p-2 rounded-xl bg-primary-bg/50 border border-white/5 bounce-in"
            :style="{ animationDelay: (index * 0.1 + horseIdx * 0.05) + 's' }"
          >
            <div class="flex items-center gap-3">
              <div class="rank-circle" :class="getRankClass(horse.rank)" aria-hidden="true">
                {{ horse.rank }}
              </div>
              <div class="flex flex-col">
                <span class="text-xs font-bold text-white">{{ horse.name.split(' ')[0] }}</span>
                <span class="text-[8px] text-secondary uppercase tracking-tighter">Pos #{{ horse.horseId }} - Rank {{ horse.rank }}</span>
              </div>
            </div>
            <div :style="{ backgroundColor: horse.color }" class="w-2 h-8 rounded-full shadow-inner" role="presentation"></div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="flex-1 flex flex-col items-center justify-center text-secondary italic text-xs text-center border-2 border-dashed border-white/5 rounded-2xl p-4" role="status">
      <svg class="mb-2 opacity-20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="m16 22 5-5"/><path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"/></svg>
      Awaiting results...
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const results = computed(() => store.state.results);

const getRankClass = (rank) => {
  if (rank === 1) return 'rank-gold';
  if (rank === 2) return 'rank-silver';
  if (rank === 3) return 'rank-bronze';
  return '';
};
</script>

<style scoped>
.rank-circle {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 900;
  color: white;
}
.rank-gold { background: linear-gradient(135deg, #fbbf24, #b45309); box-shadow: 0 0 10px rgba(251, 191, 36, 0.3); }
.rank-silver { background: linear-gradient(135deg, #94a3b8, #475569); box-shadow: 0 0 10px rgba(148, 163, 184, 0.3); }
.rank-bronze { background: linear-gradient(135deg, #d97706, #78350f); box-shadow: 0 0 10px rgba(217, 119, 6, 0.3); }

.round-result-card {
  opacity: 0;
  animation: slideInUp 0.5s ease-out forwards;
}

@keyframes slideInUp {
  from { 
    opacity: 0; 
    transform: translateY(20px) scale(0.95); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0) scale(1); 
  }
}

.rank-circle {
  transition: transform 0.3s ease;
}

.rank-circle:hover {
  transform: scale(1.2) rotate(5deg);
}
</style>
