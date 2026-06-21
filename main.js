import { Character } from './models/Character.js';
import { InventoryItem } from './models/InventoryItem.js';
import { saveGameData, loadGameData } from './data/store.js';
import { processLevelUp, removeItemFromInventory } from './services/gameService.js';
import * as ui from './ui/renderer.js';

let activeCharacter;
let inventory = [];
let isMeters = false;

function initializeApp() {
    const savedData = loadGameData();
    
    if (savedData) {
        activeCharacter = new Character(parseInt(savedData.level), savedData.hp, savedData.currentXP);
        
        if (savedData.inventory && Array.isArray(savedData.inventory)) {
            inventory = savedData.inventory.map(item => {
                if (typeof item === 'string') return new InventoryItem(item);
                return new InventoryItem(item.name, item.addedAt);
            });
        }
        
        if (document.getElementById('level-select')) document.getElementById('level-select').value = activeCharacter.level;
        updateFullUI();
    } else {
        const initialListItems = document.querySelectorAll('#inventory-display-list li');
        initialListItems.forEach(li => {
            inventory.push(new InventoryItem(li.innerText));
        });
        
        activeCharacter = new Character();
        updateFullUI();
    }
    
    bindEvents();
}
function updateFullUI() {
    ui.renderXPInterface(activeCharacter);
    ui.renderVitalityInterface(activeCharacter);
    ui.renderLevelStats(activeCharacter.level);
    ui.renderInventory(inventory, handleRemoveItem);
}

function handleStateChange() {
    const charData = {
        level: activeCharacter.level,
        hp: activeCharacter.currentHP,
        currentXP: activeCharacter.currentXP,
        mainHand: document.getElementById('main-hand')?.value || "empty",
        offHand: document.getElementById('off-hand')?.value || "empty",
        spellSlots: Array.from(document.querySelectorAll('.spell-slot')).map(cb => cb.checked),
        inventory: inventory.map(item => item.toJSON())
    };
    saveGameData(charData);
    updateFullUI();
}

function handleAddXP() {
    const xpInput = document.getElementById('xp-input');
    const amount = parseInt(xpInput.value);
    
    if (isNaN(amount) || amount <= 0) {
        ui.showError("Experience amount must be a positive number.");
        return;
    }

    activeCharacter.addExperience(amount);
    xpInput.value = '';
    
    if (processLevelUp(activeCharacter)) {
        if (document.getElementById('level-select')) {
            document.getElementById('level-select').value = activeCharacter.level;
        }
    }
    
    handleStateChange();
}

function handleModifyHP(isHeal) {
    const inputVal = document.getElementById('hp-modifier-input');
    const points = parseInt(inputVal.value);
    
    if (isNaN(points) || points <= 0) {
        ui.showError("HP modification must be a positive number.");
        return;
    }
    
    activeCharacter.modifyHP(isHeal ? points : -points);
    inputVal.value = '';
    handleStateChange();
}

function handleAddItem() {
    const itemInput = document.getElementById('new-item-name');
    const nameString = itemInput.value.trim();
    
    if (nameString === "") {
        ui.showError("Item name cannot be empty.");
        return;
    }
    
    inventory.push(new InventoryItem(nameString));
    itemInput.value = "";
    handleStateChange();
}

function handleRemoveItem(itemId) {
    inventory = removeItemFromInventory(inventory, itemId);
    handleStateChange();
}

function handleLevelSelect() {
    const selector = document.getElementById('level-select');
    activeCharacter.level = parseInt(selector.value);
    activeCharacter.updateMaxHP();
    handleStateChange();
}

function handleLongRest() {
    document.querySelectorAll('.spell-slot').forEach(checkbox => {
        checkbox.checked = false;
    });
    handleStateChange();
    alert("Long Rest Completed! Spell slots restored.");
}

function toggleUnits() {
    isMeters = !isMeters;
    const distanceElements = document.querySelectorAll('.distance-val');
    const toggleBtn = document.getElementById('unit-toggle-btn');
    
    distanceElements.forEach(el => {
        const baseFt = parseInt(el.getAttribute('data-ft'));
        if (isMeters) {
            const meters = (baseFt * 0.3048).toFixed(1);
            el.innerText = `${meters} m`;
        } else {
            el.innerText = `${baseFt} ft`;
        }
    });
    if (toggleBtn) toggleBtn.innerText = isMeters ? "Switch to Feet" : "Switch to Meters";
}

function bindEvents() {
    document.getElementById('add-xp-btn')?.addEventListener('click', handleAddXP);
    document.getElementById('damage-btn')?.addEventListener('click', () => handleModifyHP(false));
    document.getElementById('heal-btn')?.addEventListener('click', () => handleModifyHP(true));
    document.getElementById('add-item-btn')?.addEventListener('click', handleAddItem);
    document.getElementById('level-select')?.addEventListener('change', handleLevelSelect);
    document.getElementById('unit-toggle-btn')?.addEventListener('click', toggleUnits);
    document.getElementById('long-rest-btn')?.addEventListener('click', handleLongRest);
    document.getElementById('reset-app-btn')?.addEventListener('click', hardReset);
    
    document.querySelectorAll('.spell-slot').forEach(checkbox => {
        checkbox.addEventListener('change', handleStateChange);
    });
}

window.onload = initializeApp;

function hardReset() {
    localStorage.removeItem('sannlTorunnData');
    window.location.reload();
}