<template>
  <header class="header glass p-4 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4" role="banner">
    <div class="flex items-center gap-4">
      <div class="logo-container">
        <h2 class="text-2xl md:text-3xl font-black tracking-tighter text-white flex items-center gap-2">
          <span class="bg-accent text-primary-bg px-2 rounded-lg" aria-hidden="true">TRI</span>
          <span>GRAVITY</span>
        </h2>
        <p class="text-[10px] text-secondary uppercase tracking-widest font-bold mt-1">Horse Racing Championship</p>
      </div>

      <div class="status-badges flex gap-2" aria-label="Game Status">
        <span v-if="isGenerated" class="badge badge-accent">Program Ready</span>
        <span v-if="isRunning" class="badge badge-success animate-pulse">Race Live</span>
        <span v-else-if="currentRound >= 0" class="badge badge-secondary">Round {{ currentRound + 1 }} Finished</span>
      </div>
    </div>

    <div class="flex gap-3 w-full md:w-auto" role="toolbar" aria-label="Championship Controls">
      <button 
        class="btn-primary flex-1 md:flex-none" 
        @click="generate" 
        :disabled="isRunning"
        aria-label="Generate new race schedule"
      >
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
        <span>GENERATE PROGRAM</span>
      </button>
      <button 
        class="btn-success flex-1 md:flex-none"
        @click="start" 
        :disabled="!isGenerated || isRunning || currentRound >= 5"
        aria-label="Start the next race"
      >
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>START NEXT RACE</span>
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
.badge {
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 99px;
  font-weight: 800;
  text-transform: uppercase;
}
.badge-accent { background: rgba(56, 189, 248, 0.2); color: var(--accent-color); border: 1px solid rgba(56, 189, 248, 0.3); }
.badge-success { background: rgba(34, 197, 94, 0.2); color: var(--success-color); border: 1px solid rgba(34, 197, 94, 0.3); }
.badge-secondary { background: rgba(255, 255, 255, 0.1); color: var(--text-secondary); border: 1px solid rgba(255, 255, 255, 0.1); }
</style>
