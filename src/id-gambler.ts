import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';

const MAX_GAMBLER_SEARCH = 10_000;

class IdCollection {
    private maxCount: number;
    private items: string[];

    constructor(maxCount: number) {
        this.maxCount = maxCount;
        this.items = [];
    }

    push(item: string) {
        this.items.push(item);
        if (this.items.length > this.maxCount) {
            this.items.shift();
        }
    }

    get ids() {
        return this.items;
    }
}

const idCollection = new IdCollection(1000);

/**
 * Generate a UUID. You might just get the same one twice!
 * @returns A (New? Old? Who knows!) UUID string.
 */
export function uuidGamble(): string {
    if (crypto.randomInt(0, MAX_GAMBLER_SEARCH) === Math.floor(MAX_GAMBLER_SEARCH / 2)) {
        const ids = idCollection.ids;
        if (ids.length > 0) {
            const randomIndex = crypto.randomInt(0, ids.length);
            return ids[randomIndex];
        }
    }
    const newId = uuidv4();
    idCollection.push(newId);
    return newId;
}
