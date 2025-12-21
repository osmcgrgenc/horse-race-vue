<template>
  <section class="schedule-panel glass p-4 flex flex-col h-full" aria-labelledby="schedule-title">
    <div class="flex items-center justify-between mb-4">
      <h3 id="schedule-title" class="text-sm font-bold text-secondary uppercase tracking-widest flex items-center gap-2">
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
        Race Program
      </h3>
    </div>

    <div v-if="schedule.length" class="space-y-2 overflow-y-auto pr-1" role="list">
      <div 
        v-for="(round, index) in schedule" 
        :key="round.round"
        role="listitem"
        class="round-card p-3 rounded-xl border transition-all duration-300 stagger-fade-in scale-on-hover"
        :class="getRoundClasses(index)"
        :style="{ animationDelay: (index * 0.08) + 's' }"
        :aria-current="index === currentRound ? 'step' : null"
      >
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-3">
            <span class="text-xs font-bold w-6 h-6 rounded-lg flex items-center justify-center" :class="index === currentRound ? 'bg-accent text-primary-bg' : 'bg-white/5 text-secondary'" aria-hidden="true">
              {{ round.round }}
            </span>
            <span class="text-sm font-bold" :class="index === currentRound ? 'text-white' : 'text-secondary'">R{{ round.round }}</span>
          </div>
          <span class="text-[10px] font-mono" :class="index === currentRound ? 'text-accent' : 'text-secondary/50'" :aria-label="'Distance: ' + round.length + ' meters'">{{ round.length }}m</span>
        </div>
        
        <div v-if="index === currentRound" class="mt-2 h-1 bg-accent/20 rounded-full overflow-hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Race in progress">
           <div class="h-full bg-accent animate-pulse w-full progress-bar glow-pulse"></div>
        </div>
      </div>
    </div>
    <div v-else class="flex-1 flex items-center justify-center text-secondary italic text-xs text-center border-2 border-dashed border-white/5 rounded-2xl" role="status">
      Awaiting schedule generation...
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const schedule = computed(() => store.state.schedule);
const currentRound = computed(() => store.state.currentRound);

const getRoundClasses = (index) => {
  if (index === currentRound.value) {
    return 'bg-accent/10 border-accent/30 shadow-[0_0_20px_rgba(212,175,55,0.2)]';
  }
  if (index < currentRound.value) {
    return 'bg-white/2 border-transparent opacity-50 grayscale';
  }
  return 'bg-white/5 border-white/5 hover:border-white/10';
};
</script>

<style scoped>
.round-card {
  cursor: default;
  opacity: 0;
  animation: fadeInRight 0.4s ease-out forwards;
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.round-card:hover {
  transform: translateX(4px);
}
</style>
