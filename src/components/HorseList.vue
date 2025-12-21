<template>
  <section class="horse-list-panel glass p-4 flex flex-col h-full" aria-labelledby="roster-title">
    <div class="flex items-center justify-between mb-4">
      <h2 id="roster-title" class="text-lg font-bold text-white flex items-center gap-2">
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        Horse Roster
      </h2>
      <span class="text-xs text-secondary bg-white/5 px-2 py-1 rounded" aria-label="Total entries">20 Entries</span>
    </div>
    <p class="text-[10px] text-secondary/50 uppercase tracking-[0.2em] font-black mb-4">Championship Leaderboard</p>
      
    <div class="overflow-x-auto table-container">
      <table class="w-full text-left border-separate border-spacing-y-2">
        <caption class="sr-only">List of horses in the championship with their performance stats and total points</caption>
        <thead>
          <tr class="text-secondary/60 text-[10px] uppercase font-black tracking-widest">
            <th scope="col" class="pb-2 pl-2">Horse</th>
            <th scope="col" class="pb-2">Performance</th>
            <th scope="col" class="pb-2 pr-2 text-right">Points</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(horse, idx) in sortedHorses"
            :key="horse.id"
            class="horse-row group cursor-pointer stagger-fade-in"
            :style="{ animationDelay: (idx * 0.05) + 's' }"
            role="button"
            tabindex="0"
            :aria-label="'View details for ' + horse.name"
            @click="selectHorse(horse.id)"
            @keydown.enter.prevent="selectHorse(horse.id)"
            @keydown.space.prevent="selectHorse(horse.id)"
          >
            <td class="py-2 pl-2 rounded-l-xl bg-white/5 border-l-2 relative overflow-hidden" :style="{ borderLeftColor: horse.color }">
              <!-- Leader Ribbon -->
              <div v-if="idx === 0 && horse.points > 0" class="absolute top-0 right-0 bg-accent text-[8px] font-black px-2 py-0.5 rounded-bl-lg transform scale-90 origin-top-right text-primary-bg">
                LEADER
              </div>
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs" :style="{ backgroundColor: horse.color + '20', color: horse.color }" aria-hidden="true">
                  #{{ horse.id }}
                </div>
                <div>
                  <div class="text-xs font-black text-white group-hover:text-accent transition-colors">{{ horse.name.split(' (')[0] }}</div>
                  <div class="text-[9px] text-secondary/70 font-bold uppercase">{{ horse.dp }} DP Available</div>
                </div>
              </div>
            </td>
            <td class="py-2 bg-white/5 middle-td px-2">
              <div class="flex flex-col gap-1">
                 <div class="flex justify-between text-[8px] font-bold text-secondary uppercase tracking-tighter">
                   <span>Speed Avg</span>
                   <span>{{ Math.round((horse.stats.topSpeed + horse.stats.acceleration)/2) }}%</span>
                 </div>
                 <div class="h-1 bg-white/5 rounded-full overflow-hidden" role="progressbar" :aria-valuenow="Math.round((horse.stats.topSpeed + horse.stats.acceleration)/2)" aria-valuemin="0" aria-valuemax="100">
                   <div class="h-full bg-accent opacity-60 progress-bar" :style="{ width: ((horse.stats.topSpeed + horse.stats.acceleration)/2) + '%' }"></div>
                 </div>
              </div>
            </td>
            <td class="py-2 pr-3 rounded-r-xl bg-white/5 text-right">
              <span 
                class="text-sm font-black text-white counter-animate" 
                :class="{ 'text-accent': idx === 0 && horse.points > 0 }"
                :key="horse.points"
              >{{ horse.points }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const horses = computed(() => store.state.horses);
const sortedHorses = computed(() => [...horses.value].sort((a, b) => b.points - a.points));

const selectHorse = (id) => store.commit('SELECT_HORSE', id);

const getConditionColor = (val) => {
  if (val > 80) return 'var(--success-color)';
  if (val > 50) return 'var(--accent-color)';
  if (val > 30) return '#f59e0b';
  return 'var(--error-color)';
};
</script>

<style scoped>
.horse-row {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  animation: fadeInUp 0.5s ease-out forwards;
}

.horse-row:hover {
  transform: translateX(6px) scale(1.01);
  background: rgba(212, 175, 55, 0.05);
}

.horse-row:active {
  transform: translateX(4px) scale(0.98);
}

.table-container::-webkit-scrollbar {
  width: 4px;
}

/* Counter animation trigger */
.counter-animate {
  display: inline-block;
}

.counter-animate.updating {
  animation: counterPop 0.4s ease-out;
}

@keyframes counterPop {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
    color: var(--accent-color);
  }
}
</style>
