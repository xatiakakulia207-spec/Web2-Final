export class InventoryItem {
    constructor(name, addedAt = new Date()) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.addedAt = new Date(addedAt);
    }

    getFormattedDate() {
        return this.addedAt.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    }

    toJSON() {
        return { id: this.id, name: this.name, addedAt: this.addedAt.toISOString() };
    }
}