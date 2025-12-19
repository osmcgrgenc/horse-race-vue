<template>
  <div class="app-container min-h-screen flex flex-col p-3 md:p-6 gap-4 md:gap-6">
    <!-- 1. EMPTY STATE / START SCREEN -->
    <header v-if="!isGenerated" class="flex-1 flex flex-col items-center justify-center p-6 text-center animate-fade-in" role="banner">
       <div class="glass p-12 max-w-2xl w-full border-2 border-accent/20 highlight-box">
          <div class="mb-8 flex justify-center">
             <div class="w-24 h-24 bg-accent/20 rounded-3xl flex items-center justify-center rotate-12 horse-logo" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
             </div>
          </div>
          <h1 class="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
            TRIPLE <span class="text-accent underline decoration-8 underline-offset-8">GRAVITY</span>
          </h1>
          <p class="text-secondary text-lg md:text-xl mb-10 max-w-md mx-auto font-medium">
            Master the stables, upgrade your champions, and dominate the digital turf in the most advanced horse racing simulator.
          </p>
          <button @click="generate" class="btn-primary-large group" aria-label="Initialize Horse Racing Championship">
            <span>INITIALIZE CHAMPIONSHIP</span>
            <svg class="group-hover:translate-x-1 transition-transform" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
       </div>
    </header>

    <!-- 2. MAIN GAME INTERFACE -->
    <template v-else>
      <ControlPanel />
      
      <!-- Mobile Navigation -->
      <nav class="md:hidden flex gap-2 p-1 glass rounded-xl overflow-x-auto scrollbar-hide" role="tablist" aria-label="Game Sections">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          role="tab"
          :aria-selected="activeTab === tab.id"
          :aria-controls="tab.id + '-panel'"
          class="flex-1 px-4 py-2 rounded-lg text-xs transition-all whitespace-nowrap"
          :class="activeTab === tab.id ? 'bg-accent/20 text-accent font-bold' : 'text-secondary'"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </nav>

      <div class="layout-grid flex-1 overflow-hidden" :class="{ 'mobile-view': isMobile }">
        <aside v-if="!isMobile || activeTab === 'horses'" id="horses-panel" role="tabpanel" aria-labelledby="tab-horses" class="panel-section">
          <HorseList />
        </aside>

        <main v-if="!isMobile || activeTab === 'track'" id="track-panel" role="tabpanel" aria-labelledby="tab-track" class="panel-section track-container">
          <RaceTrack />
        </main>

        <aside v-if="!isMobile || activeTab === 'schedule'" id="schedule-panel" role="tabpanel" aria-labelledby="tab-schedule" class="panel-section flex flex-col gap-4">
          <RaceSchedule class="flex-1" />
          <ResultsPanel class="flex-1" />
        </aside>
      </div>
    </template>

    <!-- 3. MODALS -->
    <div id="modals" aria-live="assertive">
      <HorseDetailPopup />
      <ChampionshipCeremony />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useStore } from 'vuex';
import ControlPanel from './components/ControlPanel.vue';
import HorseList from './components/HorseList.vue';
import RaceTrack from './components/RaceTrack.vue';
import RaceSchedule from './components/RaceSchedule.vue';
import ResultsPanel from './components/ResultsPanel.vue';
import HorseDetailPopup from './components/HorseDetailPopup.vue';
import ChampionshipCeremony from './components/ChampionshipCeremony.vue';
import './styles/main.css';

const store = useStore();
const activeTab = ref('track');
const windowWidth = ref(window.innerWidth);
const isGenerated = computed(() => store.state.isGenerated);

const generate = () => store.dispatch('generateGameData');

const tabs = [
  { id: 'horses', label: 'Horses' },
  { id: 'track', label: 'Race Track' },
  { id: 'schedule', label: 'Schedule & Results' }
];

const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});

const isMobile = computed(() => windowWidth.value < 768);
</script>

<style>
.app-container {
  max-width: 1800px;
  margin: 0 auto;
  width: 100%;
}

.layout-grid {
  display: grid;
  grid-template-columns: 320px 1fr 300px;
  gap: 1.5rem;
  height: calc(100vh - 180px); /* Adjust based on header height */
  overflow: hidden;
}

@media (max-width: 1200px) {
  .layout-grid {
    grid-template-columns: 280px 1fr 280px;
    gap: 1rem;
  }
}

@media (max-width: 768px) {
  .layout-grid {
    display: block;
    height: auto;
    overflow: visible;
  }
  
  .panel-section {
    height: calc(100vh - 220px);
    overflow: hidden;
  }

  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
}

.panel-section {
  display: flex;
  flex-direction: column;
}

.track-container {
  min-width: 0; /* Prevents flex/grid overflow */
}
</style>
