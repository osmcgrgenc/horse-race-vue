<template>
  <header class="header glass p-3 sm:p-4 md:p-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 sticky top-0 z-40" role="banner">
    <div class="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-start">
      <div class="logo-container">
        <h2 class="text-xl sm:text-2xl md:text-3xl font-racing tracking-tighter text-white flex items-center gap-1 sm:gap-2">
          <span class="bg-accent text-primary-bg px-1.5 sm:px-2 rounded-lg text-sm sm:text-base md:text-lg" aria-hidden="true">TRI</span>
          <span class="text-base sm:text-xl md:text-2xl">GRAVITY</span>
        </h2>
        <p class="text-[8px] sm:text-[10px] text-secondary uppercase tracking-widest font-bold mt-0.5 sm:mt-1 hidden sm:block">Horse Racing Championship</p>
      </div>

      <div class="status-badges flex gap-1.5 sm:gap-2 flex-shrink-0" aria-label="Game Status">
        <span v-if="isGenerated" class="badge badge-accent text-[9px] sm:text-[10px] px-1.5 sm:px-2 bounce-in">Ready</span>
        <span v-if="isRunning" class="badge badge-success animate-pulse text-[9px] sm:text-[10px] px-1.5 sm:px-2 glow-pulse">LIVE</span>
        <span v-else-if="currentRound >= 0" class="badge badge-secondary text-[9px] sm:text-[10px] px-1.5 sm:px-2 slide-in-right">R{{ currentRound + 1 }}</span>
      </div>
    </div>

    <div class="flex gap-2 sm:gap-3 w-full sm:w-auto" role="toolbar" aria-label="Championship Controls">
      <button 
        class="btn-primary flex-1 sm:flex-none text-xs sm:text-sm px-3 sm:px-4 py-2.5 sm:py-3" 
        @click="generate" 
        :disabled="isRunning"
        aria-label="Generate new race schedule"
      >
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sm:w-[18px] sm:h-[18px]"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
        <span class="hidden sm:inline">GENERATE PROGRAM</span>
        <span class="sm:hidden">GENERATE</span>
      </button>
      <button 
        class="btn-success flex-1 sm:flex-none text-xs sm:text-sm px-3 sm:px-4 py-2.5 sm:py-3"
        @click="start" 
        :disabled="!isGenerated || isRunning || currentRound >= 5"
        aria-label="Start the next race"
      >
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sm:w-[18px] sm:h-[18px]"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span class="hidden sm:inline">START NEXT RACE</span>
        <span class="sm:hidden">START</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const isRunning = computed(() => store.state.isRunning);
const isGenerated = computed(() => store.state.isGenerated);
const currentRound = computed(() => store.state.currentRound);

const generate = () => store.dispatch('generateGameData');
const start = () => store.dispatch('startNextRound');
</script>

<style scoped>
.header {
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.2);
  border-bottom: 1px solid var(--border-color);
}

.badge {
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 99px;
  font-weight: 800;
  text-transform: uppercase;
  white-space: nowrap;
}

.badge-accent { 
  background: rgba(212, 175, 55, 0.2); 
  color: var(--accent-color); 
  border: 1px solid rgba(212, 175, 55, 0.3); 
}

.badge-success { 
  background: rgba(34, 197, 94, 0.2); 
  color: var(--success-color); 
  border: 1px solid rgba(34, 197, 94, 0.3); 
}

.badge-secondary { 
  background: rgba(255, 255, 255, 0.1); 
  color: var(--text-secondary); 
  border: 1px solid rgba(255, 255, 255, 0.1); 
}

/* Mobile optimizations */
@media (max-width: 640px) {
  .header {
    padding: 12px;
  }
  
  button {
    font-size: 0.75rem;
    padding: 10px 16px;
  }
}
</style>
