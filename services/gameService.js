import { xpThresholds, levelDatabase } from '../data/store.js';

export function processLevelUp(character) {
    let leveledUp = false;
    
    while (character.level < 12 && character.currentXP >= xpThresholds[character.level]) {
        character.level++;
        character.updateMaxHP();
        leveledUp = true;
        alert(`Level Up! Sannl Turunn has reached Level ${character.level}!`);
    }
    
    return leveledUp;
}

export function getTotalSpellSlots(level) {
    const stats = levelDatabase.find(data => data.level === level);
    if (!stats) return 0;

    const slotCounts = [stats.slots1, stats.slots2, stats.slots3];
    return slotCounts.reduce((total, current) => total + current, 0);
}

export function removeItemFromInventory(inventory, itemId) {
    return inventory.filter(item => item.id !== itemId);
}