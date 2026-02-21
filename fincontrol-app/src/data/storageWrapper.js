/**
 * Storage Wrapper – Abstracción sobre localStorage
 * ─────────────────────────────────────────────────
 * Interfaz CRUD genérica que permite migrar a API REST
 * cambiando solo este archivo (agnosticismo de dependencias).
 */

const STORAGE_PREFIX = 'fincontrol_';

function getKey(collection) {
  return `${STORAGE_PREFIX}${collection}`;
}

function readCollection(collection) {
  try {
    const raw = localStorage.getItem(getKey(collection));
    return raw ? JSON.parse(raw) : [];
  } catch {
    console.error(`Error reading collection: ${collection}`);
    return [];
  }
}

function writeCollection(collection, data) {
  try {
    localStorage.setItem(getKey(collection), JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error writing collection: ${collection}`, error);
    return false;
  }
}

function readSingleton(key) {
  try {
    const raw = localStorage.getItem(getKey(key));
    return raw ? JSON.parse(raw) : null;
  } catch {
    console.error(`Error reading singleton: ${key}`);
    return null;
  }
}

function writeSingleton(key, data) {
  try {
    localStorage.setItem(getKey(key), JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error writing singleton: ${key}`, error);
    return false;
  }
}

export const storageWrapper = {
  getAll(collection) {
    return readCollection(collection);
  },

  getById(collection, id) {
    const items = readCollection(collection);
    return items.find((item) => item.id === id) || null;
  },

  create(collection, item) {
    const items = readCollection(collection);
    const newItem = {
      ...item,
      id: item.id || crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    items.push(newItem);
    writeCollection(collection, items);
    return newItem;
  },

  update(collection, id, updates) {
    const items = readCollection(collection);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    items[index] = {
      ...items[index],
      ...updates,
      id, // Prevent ID override
      updatedAt: new Date().toISOString(),
    };
    writeCollection(collection, items);
    return items[index];
  },

  delete(collection, id) {
    const items = readCollection(collection);
    const filtered = items.filter((item) => item.id !== id);
    if (filtered.length === items.length) return false;
    writeCollection(collection, filtered);
    return true;
  },

  /** Read a settings/config singleton (not an array) */
  getSettings(key) {
    return readSingleton(key);
  },

  /** Write a settings/config singleton */
  setSettings(key, data) {
    return writeSingleton(key, data);
  },

  /** Check if seed data has been loaded */
  isSeeded() {
    return localStorage.getItem(`${STORAGE_PREFIX}seeded`) === 'true';
  },

  markSeeded() {
    localStorage.setItem(`${STORAGE_PREFIX}seeded`, 'true');
  },

  /** Clear all FinControl data */
  clearAll() {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  },
};
