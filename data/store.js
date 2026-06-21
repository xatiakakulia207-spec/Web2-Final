export const xpThresholds = [
    0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000  //lvl12
];

export const levelDatabase = [
    { level: 1, maxHP: 11, wisdom: 16, wisMod: "+3", profBonus: "+2", spellDC: 13, spellAtk: "+5", slots1: 2, slots2: 0, slots3: 0 },
    { level: 2, maxHP: 15, wisdom: 16, wisMod: "+3", profBonus: "+2", spellDC: 13, spellAtk: "+5", slots1: 3, slots2: 0, slots3: 0 },
    { level: 3, maxHP: 19, wisdom: 16, wisMod: "+3", profBonus: "+2", spellDC: 13, spellAtk: "+5", slots1: 4, slots2: 2, slots3: 0 },
    { level: 4, maxHP: 27, wisdom: 18, wisMod: "+4", profBonus: "+2", spellDC: 14, spellAtk: "+6", slots1: 4, slots2: 3, slots3: 0 },
    { level: 5, maxHP: 32, wisdom: 18, wisMod: "+4", profBonus: "+3", spellDC: 15, spellAtk: "+7", slots1: 4, slots2: 3, slots3: 2 }
];

export function saveGameData(data) {
    localStorage.setItem('sannlTorunnData', JSON.stringify(data));
}

export function loadGameData() {
    const savedString = localStorage.getItem('sannlTorunnData');
    return savedString ? JSON.parse(savedString) : null;
}