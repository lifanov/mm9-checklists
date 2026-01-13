import { useState, useEffect } from 'react';
import { ALL_CLASSES, TOWN_PORTALS, CLASS_TREE } from './data';

const DEFAULT_CHARACTER = {
  name: "",
  class: "Fighter", // or "Initiate" - Default to Fighter, allow change
  skills: {}, // { "Blade": "Normal", "Armor": "Expert" }
  spells: {}, // { "Bless": true, "Heal": true }
  potions: {} // { "Pure Might": true }
};

const DEFAULT_PARTY = {
  characters: [
    { ...DEFAULT_CHARACTER, id: 1, class: "Fighter" },
    { ...DEFAULT_CHARACTER, id: 2, class: "Initiate" },
    { ...DEFAULT_CHARACTER, id: 3, class: "Fighter" },
    { ...DEFAULT_CHARACTER, id: 4, class: "Initiate" }
  ],
  townPortals: {} // { "Sturmford": true }
};

export const useAppStore = () => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('mm9-checklist-data');
    return saved ? JSON.parse(saved) : DEFAULT_PARTY;
  });

  useEffect(() => {
    localStorage.setItem('mm9-checklist-data', JSON.stringify(state));
  }, [state]);

  const updateCharacter = (id, field, value) => {
    setState(prev => ({
      ...prev,
      characters: prev.characters.map(char =>
        char.id === id ? { ...char, [field]: value } : char
      )
    }));
  };

  const updateCharacterNested = (id, category, key, value) => {
    setState(prev => ({
      ...prev,
      characters: prev.characters.map(char => {
        if (char.id !== id) return char;
        const newCategory = { ...char[category] };
        if (value === false || value === null) {
          delete newCategory[key];
        } else {
          newCategory[key] = value;
        }
        return { ...char, [category]: newCategory };
      })
    }));
  };

  const toggleTownPortal = (portal) => {
    setState(prev => {
      const newPortals = { ...prev.townPortals };
      if (newPortals[portal]) delete newPortals[portal];
      else newPortals[portal] = true;
      return { ...prev, townPortals: newPortals };
    });
  };

  const resetData = () => {
    if(confirm("Are you sure you want to reset all data?")) {
        setState(DEFAULT_PARTY);
    }
  };

  return {
    party: state,
    updateCharacter,
    updateCharacterNested,
    toggleTownPortal,
    resetData
  };
};
