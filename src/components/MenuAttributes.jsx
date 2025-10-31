import React from 'react';

const MenuAttributes = ({ selectedItem, onAttributeChange }) => {
  if (!selectedItem) {
    return <div className="w-2/3 p-4">Select a menu item to edit its attributes.</div>;
  }

  return (
    <div className="w-2/3 p-4">
      <h2 className="text-xl font-bold mb-4">Menu Attributes</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Menu Code</label>
          <input
            type="text"
            value={selectedItem.code || ''}
            onChange={(e) => onAttributeChange('code', e.target.value)}
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Menu Name</label>
          <input
            type="text"
            value={selectedItem.name || ''}
            onChange={(e) => onAttributeChange('name', e.target.value)}
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Menu URL</label>
          <input
            type="text"
            value={selectedItem.url || ''}
            onChange={(e) => onAttributeChange('url', e.target.value)}
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default MenuAttributes;