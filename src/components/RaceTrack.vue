<template>
  <section class="track-area flex-1 glass p-4 md:p-6 overflow-hidden flex flex-col relative" role="region" aria-live="polite" aria-labelledby="track-title">
    <h2 id="track-title" class="sr-only">Live Race Track</h2>
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-2">
      <div v-if="currentRoundData" class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-accent text-primary-bg flex items-center justify-center font-black" aria-hidden="true">
          {{ currentRoundData.round }}
        </div>
        <div>
          <h3 class="text-sm font-bold text-white uppercase tracking-wider">Current Round</h3>
          <p class="text-xs text-accent font-mono">{{ currentRoundData.length }} Meters</p>
        </div>
      </div>
      <div v-if="isRunning" class="badge-race animate-pulse" role="status" aria-label="Race is live">
         <span class="w-2 h-2 bg-red-500 rounded-full"></span>
         LIVE COVERAGE
      </div>
    </div>
    
    <div class="lanes-outer flex-1 bg-white/5 rounded-2xl overflow-hidden relative border border-white/10">
      <div class="lanes flex-1 h-full overflow-y-auto relative p-4 scrollbar-hide">
        <!-- Finish Line Marker -->
        <div class="finish-line flex flex-col" aria-hidden="true">
          <div v-for="n in 20" :key="n" class="checker" :class="{ 'bg-white': n % 2 === 0, 'bg-black': n % 2 !== 0 }"></div>
        </div>
        
        <div 
          v-for="(horse, index) in horses" 
          :key="horse.id" 
          class="lane flex items-center gap-4 group"
          :aria-label="'Lane ' + (index + 1) + ': ' + horse.name"
        >
          <div class="lane-info flex flex-col items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:bg-accent/10 transition-colors" aria-hidden="true">
            <span class="text-[10px] text-secondary font-bold">#{{ horse.id }}</span>
          </div>
          
          <div class="lane-track flex-1 h-12 relative flex items-center">
            <!-- Starting Gate Area (Subtle) -->
            <div class="absolute left-0 top-1 bottom-1 w-1 bg-white/5 rounded-full"></div>
            
            <div 
              class="horse-node" 
              :style="{ left: horse.position + '%' }"
            >
              <div class="horse-marker flex flex-col items-center">
                <div 
                  class="horse-avatar"
                  :style="{ backgroundColor: horse.color, borderColor: 'white' }"
                  role="img"
                  :aria-label="horse.name + ' icon'"
                >
                  <span class="text-[8px] font-black text-white uppercase leading-none">{{ horse.name.split(' ')[0][0] }}</span>
                </div>
                <div class="horse-label mt-1">
                   <span class="text-[10px] font-bold text-white drop-shadow-md">{{ horse.name.split(' ')[0] }}</span>
                </div>
              </div>
            </div>
            
            <!-- Lane Separator -->
            <div class="absolute bottom-0 left-0 right-0 h-[1px] bg-white/5"></div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Empty State -->
    <div v-if="!currentRoundData" class="absolute inset-0 flex flex-col items-center justify-center bg-primary-bg/80 backdrop-blur-md rounded-2xl z-20 p-6 text-center" role="status">
      <div class="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-4" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      <h4 class="text-xl font-bold text-white mb-2">Grand Prix Awaiting</h4>
      <p class="text-secondary max-w-xs">GENERATE the race program to prepare the stable and open the track.</p>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, watch } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const isRunning = computed(() => store.state.isRunning);
const currentRound = computed(() => store.state.currentRound);
const schedule = computed(() => store.state.schedule);
const horses = computed(() => store.getters.currentRaceHorses);
const currentRoundData = computed(() => schedule.value[currentRound.value]);

let intervalId = null;

watch(isRunning, (newVal) => {
  if (newVal) {
    simulateRace();
  } else {
    clearInterval(intervalId);
  }
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

const simulateRace = () => {
  const finishedHorses = [];
  const roundLen = currentRoundData.value.length;
  
  intervalId = setInterval(() => {
    let allFinished = true;
    
    horses.value.forEach(horse => {
      if (horse.position < 100) {
        allFinished = false;
        
        const stats = horse.stats;
        
        // --- REALISTIC PHYSICS ENGINE ---
        // 1. Acceleration phase (higher acceleration means reaching top speed faster)
        const accelPhase = Math.min(1, (horse.position * 10 / 100)); // First 10% is acceleration focus
        const currentAccel = (stats.acceleration / 100) * (1 - accelPhase);
        
        // 2. Stamina degradation (long races hurt more)
        const raceDistanceProgress = horse.position / 100;
        const staminaEffect = 1.0 - (raceDistanceProgress * (1.0 - (stats.stamina / 100)) * (roundLen / 3000));
        
        // 3. Top Speed capped by Top Speed stat
        const maxVelocity = 0.8 + (stats.topSpeed / 100) * 0.8;
        
        // 4. Spirit (boost in final 20%)
        const spiritBoost = horse.position > 80 ? (stats.spirit / 200) : 0;
        
        // 5. Randomness controlled by Control stat
        const variance = (1.0 - (stats.control / 100)) * 0.5;
        const randomness = (Math.random() * variance);
        
        // 6. Luck (chance for perfect tick)
        const luckBoost = Math.random() < (stats.luck / 500) ? 0.2 : 0;

        const tickSpeed = (currentAccel + maxVelocity + spiritBoost + luckBoost + randomness) * staminaEffect;
        
        // Normalize speed to prevent extreme values (e.g., 0.5 to 2.5 per tick)
        const normalizedSpeed = Math.max(0.3, Math.min(2.5, tickSpeed));
        
        const newPos = Math.min(100, horse.position + normalizedSpeed);
        store.commit('UPDATE_HORSE_POSITION', { horseId: horse.id, position: newPos });
        
        if (newPos >= 100 && !finishedHorses.some(fh => fh.horseId === horse.id)) {
          finishedHorses.push({ 
            horseId: horse.id, 
            name: horse.name,
            color: horse.color,
            time: Date.now()
          });
        }
      }
    });
    
    if (allFinished || (finishedHorses.length === horses.value.length && horses.value.length > 0)) {
      clearInterval(intervalId);
      store.dispatch('finishRound', {
        round: currentRound.value + 1,
        results: [...finishedHorses].sort((a, b) => a.time - b.time).map((h, i) => ({ ...h, rank: i + 1 }))
      });
    }
  }, 30); // Faster tick for smoother animation
};
</script>

<style scoped>
.badge-race {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 10px;
  font-weight: 800;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.lane {
  position: relative;
}

.horse-node {
  position: absolute;
  transition: left 0.03s linear;
  z-index: 5;
  will-change: left;
}

.horse-avatar {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 2px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.finish-line {
  position: absolute;
  right: 10px;
  top: 0;
  bottom: 0;
  width: 12px;
  z-index: 2;
  opacity: 0.4;
}

.checker {
  flex: 1;
  width: 100%;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
