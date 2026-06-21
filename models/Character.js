import { levelDatabase } from '../data/store.js';

export class Character {
    constructor(level = 4, currentHP = 27, currentXP = 5585) {
        this.level = level;
        this.currentHP = currentHP;
        this.currentXP = currentXP;
        this.updateMaxHP();
    }

    updateMaxHP() {
        const stats = levelDatabase.find(data => data.level === this.level);
        this.maxHP = stats ? stats.maxHP : 27;
        if (this.currentHP > this.maxHP) this.currentHP = this.maxHP;
    }

    addExperience(amount) {
        this.currentXP += amount;
    }

    modifyHP(amount) {
        this.currentHP += amount;
        if (this.currentHP > this.maxHP) this.currentHP = this.maxHP;
        if (this.currentHP < 0) this.currentHP = 0;
    }
}