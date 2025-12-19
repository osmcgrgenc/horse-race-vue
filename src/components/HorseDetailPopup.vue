<template>
  <div v-if="horse" class="modal-overlay" @click.self="close" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-content glass p-6 max-w-md w-full animate-pop">
      <div class="flex justify-between items-start mb-6">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl" :style="{ backgroundColor: horse.color + '20', color: horse.color, border: `2px solid ${horse.color}` }" aria-hidden="true">
            #{{ horse.id }}
          </div>
          <div>
            <h2 id="modal-title" class="text-2xl font-black text-white leading-tight">{{ horse.name.split(' (')[0] }}</h2>
            <p class="text-xs text-secondary font-bold uppercase tracking-widest">Stables Profile</p>
          </div>
        </div>
        <button @click="close" class="text-secondary hover:text-white transition-colors" aria-label="Close stables profile">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <div class="dp-badge mb-6 flex items-center justify-between p-3 bg-accent/10 border border-accent/20 rounded-xl" role="status" :aria-label="horse.dp + ' Development Points available'">
        <div class="flex items-center gap-2">
           <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
           <span class="text-sm font-bold text-accent">Available DP</span>
        </div>
        <span class="text-xl font-black text-white">{{ horse.dp }}</span>
      </div>

      <div class="stats-list space-y-4">
        <div v-for="(val, stat) in horse.stats" :key="stat" class="stat-item">
          <div class="flex justify-between items-center mb-1">
            <span class="text-xs font-bold text-secondary uppercase tracking-wider">{{ stat }}</span>
            <span class="text-sm font-mono font-bold text-white">{{ val }}%</span>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex-1 h-2 bg-white/5 rounded-full overflow-hidden" role="progressbar" :aria-valuenow="val" aria-valuemin="0" aria-valuemax="100" :aria-label="stat + ': ' + val + '%'">
              <div class="h-full bg-accent transition-all duration-300" :style="{ width: val + '%' }"></div>
            </div>
            <button 
              @click="upgrade(stat)" 
              :disabled="horse.dp <= 0 || val >= 100"
              class="w-8 h-8 rounded-lg bg-accent text-primary-bg flex items-center justify-center hover:scale-105 disabled:opacity-20 transition-all font-black text-xl leading-none"
              :aria-label="'Upgrade ' + stat"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div class="mt-8 pt-6 border-t border-white/10 text-center">
        <p class="text-[10px] text-secondary/50 uppercase tracking-widest font-bold">Use DP to enhance performance before the next race</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const horseId = computed(() => store.state.selectedHorseId);
const horse = computed(() => store.state.horses.find(h => h.id === horseId.value));

const close = () => store.commit('SELECT_HORSE', null);
const upgrade = (statName) => store.commit('UPGRADE_STAT', { horseId: horseId.value, statName });
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(8px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.modal-content {
  box-shadow: 0 0 50px rgba(56, 189, 248, 0.1);
}
.animate-pop {
  animation: pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes pop {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
</style>
