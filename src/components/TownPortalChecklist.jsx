import React from 'react';
import { useAppStore } from '../store';
import { TOWN_PORTALS } from '../data';
import { Map } from 'lucide-react';

const TownPortalChecklist = () => {
  const { party, toggleTownPortal } = useAppStore();

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mt-6">
      <div className="flex items-center gap-2 mb-4">
        <Map className="w-6 h-6 text-blue-600" />
        <h2 className="text-xl font-bold text-gray-800">Town Portals Cleared</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {TOWN_PORTALS.map(portal => (
          <label key={portal} className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
            <input
              type="checkbox"
              checked={!!party.townPortals[portal]}
              onChange={() => toggleTownPortal(portal)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-gray-700">{portal}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default TownPortalChecklist;
