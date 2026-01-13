import React from 'react';
import { useAppStore } from './store';
import CharacterCard from './components/CharacterCard';
import TownPortalChecklist from './components/TownPortalChecklist';
import { RotateCcw } from 'lucide-react';

function App() {
  const { party, updateCharacter, updateCharacterNested, resetData } = useAppStore();

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Might & Magic 9 Checklist</h1>
            <p className="text-gray-500 mt-1">Track your party's progress, skills, spells, and stats.</p>
          </div>
          <button
            onClick={resetData}
            className="mt-4 md:mt-0 flex items-center gap-2 px-4 py-2 bg-white text-red-600 border border-red-200 rounded-md hover:bg-red-50 text-sm font-medium transition"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data
          </button>
        </header>

        {/* Character Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {party.characters.map(char => (
            <CharacterCard
              key={char.id}
              character={char}
              updateCharacter={updateCharacter}
              updateCharacterNested={updateCharacterNested}
            />
          ))}
        </div>

        {/* Global Checklists */}
        <TownPortalChecklist />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-400 text-sm pb-4">
          <p>Unofficial Helper for Might & Magic IX. Data based on Flamestryke's reference.</p>
        </footer>

      </div>
    </div>
  );
}

export default App;
