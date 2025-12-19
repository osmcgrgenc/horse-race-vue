import { createStore } from 'vuex';
import { generateHorses, generateSchedule } from '../utils/gameLogic';

const createState = () => ({
  horses: [],
  schedule: [],
  currentRound: -1,
  isRunning: false,
  results: [], // Array of objects: { round: number, results: [ { horseId, time, rank } ] }
  isGenerated: false,
  selectedHorseId: null
});

export const storeOptions = {
  state: createState,
  mutations: {
    SET_HORSES(state, horses) {
      state.horses = horses;
    },
    SET_SCHEDULE(state, schedule) {
      state.schedule = schedule;
    },
    SET_IS_GENERATED(state, val) {
      state.isGenerated = val;
    },
    SET_CURRENT_ROUND(state, round) {
      state.currentRound = round;
    },
    SET_IS_RUNNING(state, val) {
      state.isRunning = val;
    },
    ADD_RESULT(state, result) {
      state.results.push(result);
    },
    RESET_RESULTS(state) {
      state.results = [];
    },
    UPDATE_HORSE_POSITION(state, { horseId, position }) {
      const horse = state.horses.find(h => h.id === horseId);
      if (horse) horse.position = position;
    },
    RESET_POSITIONS(state) {
      state.horses.forEach(h => h.position = 0);
    },
    SELECT_HORSE(state, horseId) {
      state.selectedHorseId = horseId;
    },
    UPGRADE_STAT(state, { horseId, statName }) {
      const horse = state.horses.find(h => h.id === horseId);
      if (horse && horse.dp > 0 && horse.stats[statName] < 100) {
        horse.stats[statName] += 1;
        horse.dp -= 1;
      }
    },
    ADD_POINTS(state, { horseId, points }) {
      const horse = state.horses.find(h => h.id === horseId);
      if (horse) horse.points += points;
    }
  },
  actions: {
    generateGameData({ commit, state }) {
      const horses = generateHorses();
      const schedule = generateSchedule(horses);
      commit('SET_HORSES', horses);
      commit('SET_SCHEDULE', schedule);
      commit('SET_IS_GENERATED', true);
      commit('SET_CURRENT_ROUND', -1);
      commit('SET_IS_RUNNING', false);
      commit('RESET_RESULTS');
    },
    async startNextRound({ state, commit, dispatch }) {
      if (state.currentRound >= 5) return;
      commit('RESET_POSITIONS');
      commit('SET_CURRENT_ROUND', state.currentRound + 1);
      commit('SET_IS_RUNNING', true);
    },
    finishRound({ state, commit }, payload) {
      commit('SET_IS_RUNNING', false);
      const pointsTable = [15, 10, 7, 5, 4, 1, 1, 1, 1, 1];

      const roundResults = payload.results || payload;
      const sortedResults = [...roundResults].sort((a, b) => a.time - b.time);

      sortedResults.forEach((res, index) => {
        const points = pointsTable[index] || 1;
        commit('ADD_POINTS', { horseId: res.horseId, points });
      });

      commit('ADD_RESULT', {
        round: state.currentRound + 1,
        results: sortedResults
      });
    }
  },
  getters: {
    currentRaceHorses: (state) => {
      if (state.currentRound === -1 || !state.schedule[state.currentRound]) return [];
      const horseIds = state.schedule[state.currentRound].horses;
      return state.horses.filter(h => horseIds.includes(h.id));
    }
  }
};

const store = createStore(storeOptions);

export default store;
