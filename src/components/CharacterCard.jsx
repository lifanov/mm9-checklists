import React, { useMemo } from 'react';
import { CLASS_TREE, SKILL_LIMITS, SPELL_DATA, SPELLS_BY_TIER, BLACK_POTIONS } from '../data';
import { Sword, Wand, FlaskConical, Scroll, User } from 'lucide-react';

const SKILL_LEVELS = ["Normal", "Expert", "Master", "GM"];

const CharacterCard = ({ character, updateCharacter, updateCharacterNested }) => {

  // -- Class Selection Logic --
  // Determine available classes based on current selection
  // If current is Fighter, can promote to Mercenary or Crusader.
  // We need to find the "Path" or just show the current class and allow changing it if it's a base class?
  // User wants a branching menu.
  // Let's implement a simple selector that respects the tree.
  // Actually, easiest is to allow changing "Base" (Fighter/Initiate) which resets tree,
  // Or "Promote" button?
  // Let's do a Dropdown that shows valid options.

  // Helper to find path to current class (not strictly needed if we just show next steps)
  // But if I am a "Gladiator", I can't change back to "Assassin" easily without resetting.

  const availablePromotions = CLASS_TREE[character.class]?.promotions || [];

  const handlePromote = (newClass) => {
    if (confirm(`Promote ${character.class} to ${newClass}? This cannot be undone (in game logic).`)) {
      updateCharacter(character.id, 'class', newClass);
    }
  };

  const handleResetClass = () => {
    if (confirm("Reset class to Fighter/Initiate? This clears class-specific data.")) {
        // Default to Fighter for reset
        updateCharacter(character.id, 'class', 'Fighter');
    }
  };

  // -- Skill Logic --
  // Filter skills that are not "-" for this class
  const classSkills = useMemo(() => {
    const limits = SKILL_LIMITS[character.class] || {};
    return Object.keys(limits).filter(skill => limits[skill] !== "-").sort();
  }, [character.class]);

  const getSkillLimit = (skill) => SKILL_LIMITS[character.class][skill];

  const handleSkillChange = (skill, level) => {
    // level is "Normal", "Expert", "Master", "GM" or null (unlearned)
    // In UI, maybe a segmented control or dropdown?
    // Let's use a simple click-through or radio group.
    updateCharacterNested(character.id, 'skills', skill, level);
  };

  // -- Spell Logic --
  // Check which magic schools the class has
  const magicSkills = useMemo(() => {
    const limits = SKILL_LIMITS[character.class] || {};
    return ["Elemental", "Light", "Spirit", "Dark"].filter(school => limits[school] && limits[school] !== "-");
  }, [character.class]);

  const hasMagic = magicSkills.length > 0;

  // -- Render --

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full border border-gray-200">

      {/* Header */}
      <div className="p-4 bg-gray-100 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-gray-500" />
            <input
                type="text"
                placeholder="Character Name"
                className="font-bold text-lg bg-transparent border-b border-transparent focus:border-blue-500 focus:outline-none w-full"
                value={character.name}
                onChange={(e) => updateCharacter(character.id, 'name', e.target.value)}
            />
        </div>

        <div className="flex justify-between items-center mt-2">
            <div className="font-semibold text-blue-800">{character.class}</div>
            <div className="text-xs text-gray-500 cursor-pointer hover:text-red-500" onClick={handleResetClass}>Reset</div>
        </div>

        {availablePromotions.length > 0 && (
            <div className="mt-2 flex gap-2">
                {availablePromotions.map(promo => (
                    <button
                        key={promo}
                        onClick={() => handlePromote(promo)}
                        className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition"
                    >
                        Promote to {promo}
                    </button>
                ))}
            </div>
        )}
         {/* Special Case: Allow switching Base Class if currently Base Class */}
         {(character.class === "Fighter" || character.class === "Initiate") && (
             <div className="mt-1 text-xs text-gray-400">
                 <span className="cursor-pointer hover:underline" onClick={() => updateCharacter(character.id, 'class', character.class === 'Fighter' ? 'Initiate' : 'Fighter')}>
                     Switch to {character.class === 'Fighter' ? 'Initiate' : 'Fighter'}
                 </span>
             </div>
         )}
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-6">

        {/* Potions */}
        <div>
            <div className="flex items-center gap-2 mb-2 text-sm font-bold uppercase text-gray-500">
                <FlaskConical className="w-4 h-4" />
                <span>Black Potions</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {BLACK_POTIONS.map(potion => (
                    <label key={potion} className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-gray-50 rounded p-1">
                        <input
                            type="checkbox"
                            checked={!!character.potions[potion]}
                            onChange={(e) => updateCharacterNested(character.id, 'potions', potion, e.target.checked)}
                            className="text-purple-600 rounded"
                        />
                        <span className={character.potions[potion] ? "text-gray-900" : "text-gray-500"}>{potion.replace("Pure ", "")}</span>
                    </label>
                ))}
            </div>
        </div>

        {/* Skills */}
        <div>
            <div className="flex items-center gap-2 mb-2 text-sm font-bold uppercase text-gray-500">
                <Sword className="w-4 h-4" />
                <span>Skills</span>
            </div>
            <div className="space-y-1">
                {classSkills.map(skill => {
                    const limit = getSkillLimit(skill); // E, M, GM
                    const currentLevel = character.skills[skill]; // "Normal", "Expert"...

                    // Helper to check if level is allowed
                    const isAllowed = (lvl) => {
                        const tiers = ["N", "E", "M", "GM"];
                        const limitIdx = tiers.indexOf(limit);
                        const lvlIdx = lvl === "Normal" ? 0 : lvl === "Expert" ? 1 : lvl === "Master" ? 2 : 3;
                        return lvlIdx <= limitIdx;
                    };

                    return (
                        <div key={skill} className="flex flex-col sm:flex-row sm:items-center justify-between text-sm border-b border-gray-100 pb-1">
                            <span className="font-medium text-gray-700">{skill} <span className="text-xs text-gray-400">({limit})</span></span>
                            <div className="flex gap-1 mt-1 sm:mt-0">
                                {SKILL_LEVELS.map((lvl) => {
                                    if (!isAllowed(lvl)) return null;
                                    const isActive = currentLevel === lvl;
                                    const isLower = SKILL_LEVELS.indexOf(lvl) < SKILL_LEVELS.indexOf(currentLevel);

                                    // Logic: If I click "Master", I imply Normal/Expert are done?
                                    // Usually yes. But let's just highlight the current highest tier.

                                    return (
                                        <button
                                            key={lvl}
                                            onClick={() => handleSkillChange(skill, isActive ? null : lvl)} // Toggle off if clicked again? Or select.
                                            className={`px-1.5 py-0.5 text-xs border rounded ${
                                                isActive
                                                ? "bg-green-100 border-green-400 text-green-800 font-bold"
                                                : isLower
                                                    ? "bg-gray-100 text-gray-400"
                                                    : "bg-white text-gray-500 hover:bg-gray-50"
                                            }`}
                                            title={lvl}
                                        >
                                            {lvl[0]}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Spells */}
        {hasMagic && (
            <div>
                <div className="flex items-center gap-2 mb-2 text-sm font-bold uppercase text-gray-500">
                    <Scroll className="w-4 h-4" />
                    <span>Learned Spells</span>
                </div>

                {["Normal", "Expert", "Master", "GM"].map(tier => (
                    <div key={tier} className="mb-3">
                        <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">{tier}</h4>
                        <div className="grid grid-cols-1 gap-1">
                            {SPELLS_BY_TIER[tier].map(spell => {
                                // Only show if character has the School skill
                                if (!magicSkills.includes(spell.school)) return null;

                                return (
                                    <label key={spell.name} className="flex items-center space-x-2 text-xs cursor-pointer hover:bg-gray-50 p-1 rounded">
                                        <input
                                            type="checkbox"
                                            checked={!!character.spells[spell.name]}
                                            onChange={(e) => updateCharacterNested(character.id, 'spells', spell.name, e.target.checked)}
                                            className="text-blue-500 rounded"
                                        />
                                        <span className={character.spells[spell.name] ? "text-gray-900" : "text-gray-400"}>
                                            {spell.name}
                                            <span className="text-[10px] ml-1 text-gray-300">({spell.school[0]})</span>
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        )}

      </div>
    </div>
  );
};

export default CharacterCard;
