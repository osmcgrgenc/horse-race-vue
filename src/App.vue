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
          <h1 class="text-4xl md:text-6xl font-racing text-white mb-4 tracking-tighter">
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
      
      <div 
        class="layout-grid flex-1 overflow-hidden" 
        :class="{ 'mobile-view': isMobile, 'has-bottom-nav': isMobile }"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
      >
        <aside v-if="!isMobile || activeTab === 'horses'" id="horses-panel" role="tabpanel" aria-labelledby="tab-horses" class="panel-section stagger-fade-in" style="animation-delay: 0.1s">
          <HorseList />
        </aside>

        <main v-if="!isMobile || activeTab === 'track'" id="track-panel" role="tabpanel" aria-labelledby="tab-track" class="panel-section track-container stagger-fade-in" style="animation-delay: 0.2s">
          <RaceTrack />
        </main>

        <aside v-if="!isMobile || activeTab === 'schedule'" id="schedule-panel" role="tabpanel" aria-labelledby="tab-schedule" class="panel-section flex flex-col gap-4 stagger-fade-in" style="animation-delay: 0.3s">
          <RaceSchedule class="flex-1" />
          <ResultsPanel class="flex-1" />
        </aside>
      </div>
      
      <!-- Mobile Bottom Navigation Bar -->
      <nav v-if="isMobile" class="mobile-bottom-nav fixed bottom-0 left-0 right-0 glass border-t border-accent/20 z-50 bottom-nav" role="tablist" aria-label="Game Sections">
        <div class="flex justify-around items-center h-16 px-2">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            role="tab"
            :aria-selected="activeTab === tab.id"
            :aria-controls="tab.id + '-panel'"
            class="flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-all touch-target-comfortable flex-1 max-w-[120px]"
            :class="activeTab === tab.id ? 'bg-accent/20 text-accent' : 'text-secondary'"
            @click="activeTab = tab.id"
          >
            <svg v-if="tab.id === 'horses'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-0.5">
              <path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <svg v-else-if="tab.id === 'track'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-0.5">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
            </svg>
            <svg v-else-if="tab.id === 'schedule'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-0.5">
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
            </svg>
            <span class="text-[10px] font-bold uppercase tracking-tight">{{ tab.label }}</span>
            <span v-if="activeTab === tab.id" class="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></span>
          </button>
        </div>
      </nav>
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

// Swipe gesture support for mobile
const touchStartX = ref(0);
const touchEndX = ref(0);

const handleTouchStart = (e) => {
  touchStartX.value = e.touches[0].clientX;
};

const handleTouchEnd = (e) => {
  if (!isMobile.value) return;
  
  touchEndX.value = e.changedTouches[0].clientX;
  handleSwipe();
};

const handleSwipe = () => {
  const swipeThreshold = 50;
  const diff = touchStartX.value - touchEndX.value;
  
  if (Math.abs(diff) > swipeThreshold) {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab.value);
    
    if (diff > 0 && currentIndex < tabs.length - 1) {
      // Swipe left - next tab
      activeTab.value = tabs[currentIndex + 1].id;
    } else if (diff < 0 && currentIndex > 0) {
      // Swipe right - previous tab
      activeTab.value = tabs[currentIndex - 1].id;
    }
  }
};

onMounted(() => {
  window.addEventListener('resize', handleResize);
  // Add touch event listeners for swipe
  const layoutGrid = document.querySelector('.layout-grid');
  if (layoutGrid) {
    layoutGrid.addEventListener('touchstart', handleTouchStart, { passive: true });
    layoutGrid.addEventListener('touchend', handleTouchEnd, { passive: true });
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  const layoutGrid = document.querySelector('.layout-grid');
  if (layoutGrid) {
    layoutGrid.removeEventListener('touchstart', handleTouchStart);
    layoutGrid.removeEventListener('touchend', handleTouchEnd);
  }
});

const isMobile = computed(() => windowWidth.value < 768);
</script>

<style>
/* ============================================
   MOBILE-FIRST LAYOUT SYSTEM
   ============================================ */

.app-container {
  max-width: 1800px;
  margin: 0 auto;
  width: 100%;
  /* Mobile-first padding */
  padding: var(--container-padding);
}

/* Base: Mobile Layout (320px+) - Single Column */
.layout-grid {
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
  width: 100%;
  /* Mobile: Full viewport height minus header and nav */
  min-height: calc(100vh - var(--header-height) - 60px);
}

.panel-section {
  display: flex;
  flex-direction: column;
  /* Mobile: Fixed height for scrollable content */
  height: calc(100vh - var(--header-height) - 80px);
  overflow: hidden;
  border-radius: 16px;
}

.track-container {
  min-width: 0;
  /* Mobile: Race track gets more space */
  min-height: 400px;
}

/* Hide scrollbar on mobile */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Small devices (640px+) - Still single column but more spacing */
@media (min-width: 640px) {
  .panel-section {
    height: calc(100vh - var(--header-height) - 100px);
  }
}

/* Medium devices (768px+) - 2 Column Layout */
@media (min-width: 768px) {
  .layout-grid {
    display: grid;
    grid-template-columns: 280px 1fr;
    grid-template-rows: 1fr;
    gap: var(--section-gap);
    height: calc(100vh - var(--header-height) - var(--section-gap));
  }
  
  .panel-section {
    height: 100%;
    min-height: 0;
  }
  
  .track-container {
    min-height: 0;
  }
  
  /* Show scrollbar on larger screens */
  .scrollbar-hide::-webkit-scrollbar {
    display: block;
  }
}

/* Large devices (1024px+) - 3 Column Layout */
@media (min-width: 1024px) {
  .layout-grid {
    grid-template-columns: 300px 1fr 300px;
    gap: var(--section-gap);
  }
}

/* Extra large devices (1280px+) - Optimized spacing */
@media (min-width: 1280px) {
  .layout-grid {
    grid-template-columns: 320px 1fr 320px;
    gap: 24px;
  }
}

/* Mobile with bottom nav - Add padding */
.has-bottom-nav {
  padding-bottom: 80px;
}

/* Mobile Bottom Navigation Styles */
.mobile-bottom-nav {
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.3);
}

.mobile-bottom-nav button {
  position: relative;
}

.mobile-bottom-nav button:active {
  transform: scale(0.95);
}

/* Landscape orientation on mobile - Optimize for race track */
@media (max-width: 768px) and (orientation: landscape) {
  .layout-grid {
    min-height: calc(100vh - var(--header-height) - 50px);
  }
  
  .panel-section {
    height: calc(100vh - var(--header-height) - 60px);
  }
  
  .track-container {
    min-height: 300px;
  }
  
  .has-bottom-nav {
    padding-bottom: 70px;
  }
  
  .mobile-bottom-nav {
    height: 60px;
  }
}
</style>
