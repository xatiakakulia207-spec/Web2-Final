import { levelDatabase, xpThresholds } from '../data/store.js';

export function renderXPInterface(character) {
    const nextLevelXP = xpThresholds[character.level] || xpThresholds[11];
    const prevLevelXP = xpThresholds[character.level - 1] || 0;

    document.getElementById('current-xp').innerText = character.currentXP;
    document.getElementById('next-level-xp').innerText = nextLevelXP;

    const xpEarnedThisLevel = character.currentXP - prevLevelXP;
    const xpNeededThisLevel = nextLevelXP - prevLevelXP;
    
    let percent = (xpEarnedThisLevel / xpNeededThisLevel) * 100;
    percent = Math.max(0, Math.min(100, percent));

    const xpBar = document.getElementById('xp-bar-fill');
    if (xpBar) {
        xpBar.style.width = `${percent}%`;
        const hue = 45 + (55 * (percent / 100));
        xpBar.style.backgroundColor = `hsl(${hue}, 65%, 50%)`;
    }
}

export function renderVitalityInterface(character) {
    document.getElementById('current-hp').innerText = character.currentHP;
    document.getElementById('max-hp').innerText = character.maxHP;
    
    const hpBarFill = document.getElementById('hp-bar-fill');
    if (hpBarFill) {
        const displayPercentage = (character.currentHP / character.maxHP) * 100;
        hpBarFill.style.width = `${displayPercentage}%`;
    }

    const dsSection = document.getElementById('death-saves-section');
    if (dsSection) {
        if (character.currentHP === 0) {
            dsSection.classList.remove('hidden');
        } else {
            dsSection.classList.add('hidden');
            document.querySelectorAll('.ds-success, .ds-fail').forEach(cb => cb.checked = false);
        }
    }
}

export function renderLevelStats(level) {
    const levelData = levelDatabase.find(data => data.level === level);
    if (!levelData) return;

    document.getElementById('wis-score').innerText = levelData.wisdom;
    document.getElementById('wis-mod').innerText = levelData.wisMod;
    document.getElementById('prof-bonus').innerText = levelData.profBonus;
    
    document.querySelectorAll('.spell-dc').forEach(el => el.innerText = levelData.spellDC);
    document.querySelectorAll('.spell-attack').forEach(el => el.innerText = levelData.spellAtk);
    document.querySelectorAll('.wis-mod-text').forEach(el => el.innerText = levelData.wisMod.replace('+', ''));
    
    renderSpellSlots(levelData);
    renderSpellAndCantripUnlocks(level, levelData.spellDC);
}

function renderSpellSlots(levelData) {
    const level3Container = document.getElementById('level-3-slots-container');
    if (level3Container) {
        if (levelData.slots3 > 0) {
            level3Container.style.display = 'flex';
            if (document.getElementById('slot3-1')) document.getElementById('slot3-1').style.display = levelData.slots3 >= 1 ? 'inline-block' : 'none';
            if (document.getElementById('slot3-2')) document.getElementById('slot3-2').style.display = levelData.slots3 >= 2 ? 'inline-block' : 'none';
        } else {
            level3Container.style.display = 'none';
        }
    }

    if (document.getElementById('slot1-3')) document.getElementById('slot1-3').style.display = levelData.slots1 >= 3 ? 'inline-block' : 'none';
    if (document.getElementById('slot1-4')) document.getElementById('slot1-4').style.display = levelData.slots1 >= 4 ? 'inline-block' : 'none';
    if (document.getElementById('slot2-1')) document.getElementById('slot2-1').style.display = levelData.slots2 >= 1 ? 'inline-block' : 'none';
    if (document.getElementById('slot2-2')) document.getElementById('slot2-2').style.display = levelData.slots2 >= 2 ? 'inline-block' : 'none';
    if (document.getElementById('slot2-3')) document.getElementById('slot2-3').style.display = levelData.slots2 >= 3 ? 'inline-block' : 'none';
}

function renderSpellAndCantripUnlocks(level, spellDC) {
    const magicWeaponSpell = document.getElementById('magic-weapon-spell');
    if (magicWeaponSpell) {
        if (level >= 5) {
            magicWeaponSpell.innerHTML = `<summary>Magic Weapon</summary><div class="details-content"><p><strong>Action:</strong> Lvl2 Spell; Bonus Action (Concentration, 1 hour)</p><p><strong>Effect:</strong> Touched weapon becomes a magic weapon with a +1 bonus to attack rolls and damage rolls.</p></div>`;
            magicWeaponSpell.classList.remove('locked-spell');
        } else {
            magicWeaponSpell.innerHTML = `<summary>Magic Weapon 🔒 (Unlocks Level 5)</summary><div class="details-content"><p><em>This spell will become available when you reach Level 5.</em></p></div>`;
            magicWeaponSpell.classList.add('locked-spell');
        }
    }

    const spiritGuardianSpell = document.getElementById('spirit-guardian-spell');
    if (spiritGuardianSpell) {
        if (level >= 5) {
            spiritGuardianSpell.innerHTML = `<summary>Spirit Guardian</summary><div class="details-content"><p><strong>Action:</strong> Lvl3 Spell; Action (Concentration, 10 minutes)</p><p><strong>Effect:</strong> Spirits swirl around you in 15ft radius, those inside make wisdom save 3d8 radiant damage if they fail and half if they don't.</p></div>`;
            spiritGuardianSpell.classList.remove('locked-spell');
        } else {
            spiritGuardianSpell.innerHTML = `<summary>Spirit Guardian 🔒 (Unlocks Level 5)</summary><div class="details-content"><p><em>This spell will become available when you reach Level 5.</em></p></div>`;
            spiritGuardianSpell.classList.add('locked-spell');
        }
    }

    const massHealingWordSpell = document.getElementById('mass-haling-word-spell');
    if (massHealingWordSpell) {
        if (level >= 5) {
            massHealingWordSpell.innerHTML = `<summary>Mass Healing Word</summary><div class="details-content"><p><strong>Action:</strong> Lvl3 Spell; Bonus Action</p><p><strong>Effect:</strong> Within 60ft range can heal up to 6 targets 1d4 + WIS(3) to each.</p></div>`;
            massHealingWordSpell.classList.remove('locked-spell');
        } else {
            massHealingWordSpell.innerHTML = `<summary>Mass Healing Word 🔒 (Unlocks Level 5)</summary><div class="details-content"><p><em>This spell will become available when you reach Level 5.</em></p></div>`;
            massHealingWordSpell.classList.add('locked-spell');
        }
    }
    
    const tollTheDeadSpell = document.getElementById('toll-the-dead-spell');
    if (tollTheDeadSpell) {
        const dmg = level >= 5 ? "2d8 necrotic (2d12 if the target is missing any hit points)" : "1d8 necrotic (1d12 if the target is missing any hit points)";
        tollTheDeadSpell.innerHTML = `<summary>Toll the Dead</summary><div class="details-content"><p><strong>Save:</strong> Wisdom Save (DC <span class="spell-dc">${spellDC}</span>)</p><p><strong>Damage:</strong> ${dmg}.</p></div>`;
    }

    const sacredFlameSpell = document.getElementById('sacred-flame-spell');
    if (sacredFlameSpell) {
        const dmg = level >= 5 ? "2d8 radiant" : "1d8 radiant";
        sacredFlameSpell.innerHTML = `<summary>Sacred Flame</summary><div class="details-content"><p><strong>Save:</strong> Dexterity Save (DC <span class="spell-dc">${spellDC}</span>)</p><p><strong>Damage:</strong> ${dmg}.</p></div>`;
    }
}

export function renderInventory(inventoryArray, removeCallback) {
    const list = document.getElementById('inventory-display-list');
    if (!list) return;
    list.innerHTML = '';
    
    inventoryArray.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${item.name}</strong> <span style="font-size: 0.8em; color: gray;">(${item.getFormattedDate()})</span>`;
        li.style.cursor = 'pointer';
        li.onclick = () => removeCallback(item.id);
        list.appendChild(li);
    });
}

export function showError(message) {
    alert(`Validation Error: ${message}`);
}