const COLORS = [
    '#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FF33A1',
    '#33FFF3', '#F3FF33', '#FF8C33', '#8C33FF', '#33FF8C',
    '#FF3333', '#3333FF', '#33FF33', '#FFFF33', '#FF33FF',
    '#33FFFF', '#800000', '#008000', '#000080', '#808000'
];

const NAMES = [
    'Storm', 'Thunder', 'Blaze', 'Shadow', 'Bolt',
    'Spirit', 'Comet', 'Dash', 'Flash', 'Titan',
    'Apollo', 'Zeus', 'Ares', 'Hades', 'Poseidon',
    'Atlas', 'Thor', 'Odin', 'Loki', 'Freya'
];

export const generateHorses = () => {
    return NAMES.slice(0, 20).map((name, index) => ({
        id: index + 1,
        name: `${name} (${index + 1})`,
        color: COLORS[index],
        stats: {
            acceleration: Math.floor(Math.random() * 40) + 30, // 30-70 initially
            topSpeed: Math.floor(Math.random() * 40) + 30,
            stamina: Math.floor(Math.random() * 40) + 30,
            control: Math.floor(Math.random() * 40) + 30,
            spirit: Math.floor(Math.random() * 40) + 30,
            luck: Math.floor(Math.random() * 40) + 10,
        },
        dp: 20, // Initial Development Points
        points: 0,
        position: 0
    }));
};

const shuffle = (items) => {
    const array = [...items];
    for (let i = array.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

export const generateSchedule = (horses) => {
    const lengths = [1200, 1400, 1600, 1800, 2000, 2200];
    return lengths.map((length, index) => {
        // Randomly select 10 horses from the 20 available
        const selectedHorses = shuffle(horses)
            .slice(0, 10)
            .map(h => h.id);

        return {
            round: index + 1,
            length: length,
            horses: selectedHorses
        };
    });
};
