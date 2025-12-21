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
    
    <div class="lanes-outer flex-1 rounded-2xl overflow-hidden relative border-2 border-accent/20 track-container">
      <!-- Grass Texture Background -->
      <div class="track-grass-bg"></div>
      
      <div class="lanes flex-1 h-full overflow-y-auto relative p-4 scrollbar-hide">
        <!-- Starting Gate -->
        <div class="starting-gate" :class="{ 'gate-opening': isRunning && gateOpened }" aria-hidden="true">
          <div class="gate-post" v-for="n in horses.length" :key="n"></div>
        </div>
        
        <!-- Finish Line with Animation -->
        <div class="finish-line" :class="{ 'finish-line-active': isRunning, 'photo-finish': isPhotoFinish }" aria-hidden="true">
          <div class="finish-flag">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2">
              <path d="M4 4h16v16H4z"/>
              <path d="M4 4l8 8-8 8"/>
            </svg>
          </div>
          <div class="finish-checkerboard">
            <div v-for="n in 20" :key="n" class="checker" :class="{ 'checker-white': n % 2 === 0, 'checker-black': n % 2 !== 0 }"></div>
          </div>
        </div>
        
        <!-- Lane Markers (Distance markers) -->
        <div class="distance-markers" aria-hidden="true">
          <div v-for="marker in 5" :key="marker" class="distance-marker" :style="{ left: (marker * 20) + '%' }">
            <div class="marker-line"></div>
            <span class="marker-text">{{ Math.round(currentRoundData?.length * (marker * 0.2)) || 0 }}m</span>
          </div>
        </div>
        
        <div 
          v-for="(horse, index) in horses" 
          :key="horse.id" 
          class="lane flex items-center gap-3 sm:gap-4 group stagger-fade-in"
          :style="{ animationDelay: (index * 0.05) + 's' }"
          :aria-label="'Lane ' + (index + 1) + ': ' + horse.name"
        >
          <div class="lane-info flex flex-col items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary-bg/80 border-2 border-accent/30 group-hover:bg-accent/20 transition-all relative" aria-hidden="true">
            <span class="text-xs sm:text-sm font-black text-accent">#{{ horse.id }}</span>
            <!-- Position Badge -->
            <div v-if="isRunning && getHorseRank(horse.id) <= 3" class="position-badge" :class="'rank-' + getHorseRank(horse.id)">
              {{ getHorseRank(horse.id) }}
            </div>
          </div>
          
          <div class="lane-track flex-1 h-14 sm:h-16 relative flex items-center">
            <!-- Lane Grass Pattern -->
            <div class="lane-grass"></div>
            
            <!-- Lane Center Line -->
            <div class="lane-center-line"></div>
            
            <!-- Starting Gate Area -->
            <div class="starting-gate-area">
              <div class="gate-bar"></div>
            </div>
            
            <!-- Horse with SVG and Effects -->
            <div 
              class="horse-node" 
              :style="getHorseStyle(horse)"
            >
              <!-- Dust Cloud Effect -->
              <div v-if="isRunning && horse.position > 5" class="dust-cloud" :style="{ opacity: Math.min(0.6, horse.position / 100) }"></div>
              
              <div class="horse-marker flex flex-col items-center">
                <!-- SVG Horse Silhouette -->
                <div 
                  class="horse-silhouette"
                  :style="{ 
                    backgroundColor: horse.color,
                    filter: `drop-shadow(0 0 8px ${horse.color}80)`
                  }"
                  role="img"
                  :aria-label="horse.name + ' racing'"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="horse-svg">
                    <!-- Running Horse Silhouette -->
                    <path d="M20 60 Q30 40, 40 50 Q50 45, 55 55 Q60 50, 65 60 Q70 55, 75 65 Q80 60, 85 70 L90 75 L85 80 Q80 75, 75 85 Q70 80, 65 90 Q60 85, 55 95 Q50 90, 40 100 Q30 95, 20 90 Z" fill="currentColor" opacity="0.9"/>
                    <circle cx="35" cy="50" r="8" fill="currentColor" opacity="0.7"/>
                    <path d="M15 70 Q20 65, 25 70" stroke="currentColor" stroke-width="3" fill="none" opacity="0.6"/>
                  </svg>
                </div>
                
                <!-- Speed Indicator Lines -->
                <div v-if="isRunning" class="speed-lines" :style="{ opacity: getSpeedIndicator(horse) }">
                  <div class="speed-line" v-for="n in 3" :key="n"></div>
                </div>
                
                <!-- Horse Label with Position -->
                <div class="horse-label mt-1">
                  <span class="text-[10px] sm:text-xs font-bold text-white drop-shadow-lg">{{ horse.name.split(' ')[0] }}</span>
                  <span v-if="isRunning" class="text-[8px] text-accent font-black ml-1">#{{ getHorseRank(horse.id) }}</span>
                </div>
              </div>
            </div>
            
            <!-- Lane Separator -->
            <div class="lane-separator"></div>
          </div>
        </div>
      </div>
      
      <!-- Real-time Ranking Sidebar (Desktop only) -->
      <div v-if="isRunning && horses.length > 0" class="ranking-sidebar hidden lg:block">
        <div class="ranking-header">
          <span class="text-xs font-black text-accent uppercase">Live Ranking</span>
        </div>
        <div class="ranking-list">
          <div 
            v-for="(rankedHorse, idx) in getRankedHorses()" 
            :key="rankedHorse.id"
            class="ranking-item"
            :class="{ 'ranking-top3': idx < 3 }"
          >
            <span class="ranking-number">{{ idx + 1 }}</span>
            <div class="ranking-horse-info">
              <div class="ranking-color" :style="{ backgroundColor: rankedHorse.color }"></div>
              <span class="ranking-name">{{ rankedHorse.name.split(' ')[0] }}</span>
            </div>
            <span class="ranking-progress">{{ Math.round(rankedHorse.position) }}%</span>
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

// Photo finish effect - trigger when horses are near finish
const isPhotoFinish = computed(() => {
  if (!isRunning.value || horses.value.length === 0) return false;
  return horses.value.some(h => h.position > 95 && h.position < 100);
});

let intervalId = null;
let gateOpened = false;

watch(isRunning, (newVal) => {
  if (newVal) {
    gateOpened = false;
    // Trigger gate opening animation
    setTimeout(() => {
      gateOpened = true;
      simulateRace();
    }, 800); // Gate opens after 800ms
  } else {
    clearInterval(intervalId);
    gateOpened = false;
  }
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

// Helper functions for visual enhancements
const getHorseRank = (horseId) => {
  const sorted = [...horses.value].sort((a, b) => b.position - a.position);
  return sorted.findIndex(h => h.id === horseId) + 1;
};

const getRankedHorses = () => {
  return [...horses.value].sort((a, b) => b.position - a.position);
};

const getHorseStyle = (horse) => {
  // Perspective effect: horses further ahead appear slightly larger
  const scale = 1 + (horse.position / 100) * 0.2;
  const translateY = -(horse.position / 100) * 5; // Slight upward movement for depth
  
  return {
    left: horse.position + '%',
    transform: `translateY(${translateY}px) scale(${scale})`,
    zIndex: Math.floor(horse.position / 10) + 5
  };
};

const getSpeedIndicator = (horse) => {
  // Calculate relative speed based on position change
  const speed = Math.min(1, horse.position / 50); // Max opacity at 50% progress
  return speed * 0.8;
};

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
/* ============================================
   TRACK CONTAINER & GRASS TEXTURE
   ============================================ */
.track-container {
  background: linear-gradient(135deg, var(--grass-green) 0%, var(--grass-green-light) 100%);
  box-shadow: 
    inset 0 2px 20px rgba(0, 0, 0, 0.3),
    0 0 0 2px rgba(212, 175, 55, 0.1);
}

.track-grass-bg {
  position: absolute;
  inset: 0;
  background-image: 
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 2px,
      rgba(26, 92, 46, 0.1) 2px,
      rgba(26, 92, 46, 0.1) 4px
    ),
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(13, 46, 26, 0.1) 2px,
      rgba(13, 46, 26, 0.1) 4px
    );
  opacity: 0.3;
  pointer-events: none;
  z-index: 0;
}

/* ============================================
   STARTING GATE
   ============================================ */
.starting-gate {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 20px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px;
}

.gate-post {
  flex: 1;
  background: linear-gradient(90deg, rgba(212, 175, 55, 0.4), rgba(212, 175, 55, 0.1));
  border-right: 2px solid var(--accent-color);
  border-radius: 2px;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.starting-gate.gate-opening .gate-post {
  transform: translateX(-100%);
  opacity: 0;
}

.starting-gate.gate-opening .gate-post:nth-child(odd) {
  animation-delay: 0.1s;
}

.starting-gate.gate-opening .gate-post:nth-child(even) {
  animation-delay: 0.2s;
}

.starting-gate-area {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 30px;
  z-index: 1;
}

.gate-bar {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  height: 3px;
  background: repeating-linear-gradient(
    90deg,
    var(--accent-color) 0,
    var(--accent-color) 5px,
    transparent 5px,
    transparent 10px
  );
  opacity: 0.6;
  transition: opacity 0.8s ease-out;
}

.starting-gate.gate-opening ~ .lanes .starting-gate-area .gate-bar {
  opacity: 0;
  transform: translateY(-50%) translateX(-100%);
}

/* ============================================
   FINISH LINE
   ============================================ */
.finish-line {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 40px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 4px;
}

.finish-flag {
  width: 24px;
  height: 24px;
  color: var(--accent-color);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
  animation: flagWave 2s ease-in-out infinite;
}

.finish-checkerboard {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 2px solid var(--accent-color);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
}

.finish-line-active .finish-checkerboard {
  animation: finishPulse 1s ease-in-out infinite;
  box-shadow: 0 0 30px rgba(212, 175, 55, 0.8);
}

/* Photo Finish Effect */
.finish-line.photo-finish {
  animation: photoFinishFlash 0.5s ease-out;
}

.finish-line.photo-finish .finish-checkerboard {
  animation: finishPulse 0.3s ease-in-out infinite, photoFinishGlow 0.5s ease-out;
  box-shadow: 0 0 50px rgba(212, 175, 55, 1);
}

@keyframes photoFinishFlash {
  0%, 100% {
    filter: brightness(1);
  }
  25% {
    filter: brightness(2.5) contrast(1.3);
  }
  50% {
    filter: brightness(1.5) contrast(1.1);
  }
  75% {
    filter: brightness(2) contrast(1.2);
  }
}

@keyframes photoFinishGlow {
  0% {
    box-shadow: 0 0 30px rgba(212, 175, 55, 0.8);
  }
  50% {
    box-shadow: 0 0 60px rgba(212, 175, 55, 1), 0 0 100px rgba(212, 175, 55, 0.6);
  }
  100% {
    box-shadow: 0 0 30px rgba(212, 175, 55, 0.8);
  }
}

.checker {
  flex: 1;
  width: 100%;
}

.checker-white {
  background: #ffffff;
}

.checker-black {
  background: #000000;
}

@keyframes flagWave {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}

@keyframes finishPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* ============================================
   DISTANCE MARKERS
   ============================================ */
.distance-markers {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.distance-marker {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
}

.marker-line {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(212, 175, 55, 0.3) 10%,
    rgba(212, 175, 55, 0.3) 90%,
    transparent
  );
}

.marker-text {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 8px;
  font-weight: 800;
  color: var(--accent-color);
  background: rgba(10, 26, 16, 0.8);
  padding: 2px 4px;
  border-radius: 4px;
  white-space: nowrap;
}

/* ============================================
   LANE STYLING
   ============================================ */
.lane {
  position: relative;
  margin-bottom: 4px;
}

.lane-track {
  background: linear-gradient(
    180deg,
    rgba(26, 92, 46, 0.2) 0%,
    rgba(13, 46, 26, 0.3) 50%,
    rgba(26, 92, 46, 0.2) 100%
  );
  border-radius: 8px;
  border: 1px solid rgba(212, 175, 55, 0.1);
  overflow: hidden;
}

.lane-grass {
  position: absolute;
  inset: 0;
  background-image: 
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 8px,
      rgba(26, 92, 46, 0.1) 8px,
      rgba(26, 92, 46, 0.1) 10px
    );
  pointer-events: none;
}

.lane-center-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 10px,
    rgba(212, 175, 55, 0.2) 10px,
    rgba(212, 175, 55, 0.2) 12px
  );
  transform: translateY(-50%);
  pointer-events: none;
}

.lane-separator {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(212, 175, 55, 0.3) 20%,
    rgba(212, 175, 55, 0.3) 80%,
    transparent
  );
}

/* ============================================
   HORSE NODE & ANIMATIONS
   ============================================ */
.horse-node {
  position: absolute;
  transition: left 0.03s linear, transform 0.03s linear;
  z-index: 5;
  will-change: left, transform;
  transform-origin: center bottom;
}

.horse-silhouette {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid rgba(255, 255, 255, 0.9);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.4),
    0 0 0 2px rgba(255, 255, 255, 0.3);
  position: relative;
  animation: horseRun 0.5s ease-in-out infinite;
}

.horse-svg {
  width: 24px;
  height: 24px;
  color: rgba(255, 255, 255, 0.95);
}

@keyframes horseRun {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-2px) rotate(2deg); }
}

/* Dust Cloud Effect */
.dust-cloud {
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 20px;
  background: radial-gradient(
    ellipse,
    rgba(139, 69, 19, 0.4) 0%,
    rgba(139, 69, 19, 0.2) 40%,
    transparent 70%
  );
  border-radius: 50%;
  animation: dustRise 1s ease-out infinite;
  pointer-events: none;
  z-index: 1;
}

@keyframes dustRise {
  0% {
    transform: translateX(-50%) translateY(0) scale(0.8);
    opacity: 0.6;
  }
  100% {
    transform: translateX(-50%) translateY(-10px) scale(1.2);
    opacity: 0;
  }
}

/* Speed Indicator Lines */
.speed-lines {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 2px;
  pointer-events: none;
}

.speed-line {
  width: 2px;
  height: 8px;
  background: linear-gradient(
    to top,
    var(--accent-color),
    transparent
  );
  animation: speedLine 0.3s ease-out infinite;
}

.speed-line:nth-child(2) {
  animation-delay: 0.1s;
}

.speed-line:nth-child(3) {
  animation-delay: 0.2s;
}

@keyframes speedLine {
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(-8px);
    opacity: 0;
  }
}

/* ============================================
   POSITION BADGES
   ============================================ */
.position-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 900;
  color: white;
  border: 2px solid var(--primary-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  animation: badgePulse 1s ease-in-out infinite;
}

.position-badge.rank-1 {
  background: linear-gradient(135deg, #fbbf24, #b45309);
  box-shadow: 0 0 12px rgba(251, 191, 36, 0.6);
}

.position-badge.rank-2 {
  background: linear-gradient(135deg, #94a3b8, #475569);
  box-shadow: 0 0 12px rgba(148, 163, 184, 0.6);
}

.position-badge.rank-3 {
  background: linear-gradient(135deg, #d97706, #78350f);
  box-shadow: 0 0 12px rgba(217, 119, 6, 0.6);
}

@keyframes badgePulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

/* ============================================
   RANKING SIDEBAR
   ============================================ */
.ranking-sidebar {
  position: absolute;
  right: 16px;
  top: 16px;
  width: 180px;
  background: rgba(10, 26, 16, 0.95);
  backdrop-filter: blur(10px);
  border: 2px solid var(--accent-color);
  border-radius: 12px;
  padding: 12px;
  z-index: 20;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.ranking-header {
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(212, 175, 55, 0.3);
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  transition: all 0.2s;
}

.ranking-item.ranking-top3 {
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.3);
}

.ranking-number {
  font-size: 12px;
  font-weight: 900;
  color: var(--accent-color);
  min-width: 20px;
}

.ranking-horse-info {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
}

.ranking-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.ranking-name {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-primary);
}

.ranking-progress {
  font-size: 10px;
  font-weight: 800;
  color: var(--accent-color);
  font-family: monospace;
}

/* ============================================
   BADGE & UTILITIES
   ============================================ */
.badge-race {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(220, 38, 38, 0.15);
  color: #dc2626;
  padding: 6px 14px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 800;
  border: 1px solid rgba(220, 38, 38, 0.3);
  box-shadow: 0 0 12px rgba(220, 38, 38, 0.2);
}

.lane-info {
  position: relative;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Mobile optimizations */
@media (max-width: 640px) {
  .horse-silhouette {
    width: 32px;
    height: 32px;
  }
  
  .horse-svg {
    width: 20px;
    height: 20px;
  }
  
  .finish-line {
    width: 30px;
  }
  
  .distance-marker {
    display: none;
  }
}
</style>
