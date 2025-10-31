import React from 'react';

const MenuTree = ({ menuData, onAddBefore, onAddAfter, onAddSubmenu, onDelete, onSelect, selectedNodeId }) => {
  const handleNodeClick = (node) => {
    onSelect(node);
  };

  const handleContextMenu = (node, action) => {
    switch (action) {
      case 'addBefore':
        onAddBefore(node);
        break;
      case 'addAfter':
        onAddAfter(node);
        break;
      case 'addSubmenu':
        onAddSubmenu(node);
        break;
      case 'delete':
        onDelete(node);
        break;
      default:
        break;
    }
  };

  const renderTree = (nodes) => {
    return nodes.map((node) => (
      <div key={node.id} className="ml-4">
        <div
          className={`p-2 cursor-pointer ${selectedNodeId === node.id ? 'bg-blue-100' : 'hover:bg-gray-100'}`}
          onClick={() => handleNodeClick(node)}
          onContextMenu={(e) => {
            e.preventDefault();
            const menu = document.createElement('div');
            menu.className = "absolute bg-white shadow-md rounded p-2 z-50";
            menu.style.top = `${e.clientY}px`;
            menu.style.left = `${e.clientX}px`;

            const actions = [
              { label: 'Add Before', action: 'addBefore' },
              { label: 'Add After', action: 'addAfter' },
              { label: 'Add Submenu', action: 'addSubmenu' },
              { label: 'Delete', action: 'delete' },
            ];

            actions.forEach(({ label, action }) => {
              const button = document.createElement('button');
              button.className = "block w-full text-left p-2 hover:bg-gray-100";
              button.textContent = label;
              button.onclick = () => {
                handleContextMenu(node, action);
                document.body.removeChild(menu);
              };
              menu.appendChild(button);
            });

            document.body.appendChild(menu);

            const closeMenu = () => {
              document.body.removeChild(menu);
              document.removeEventListener('click', closeMenu);
            };

            document.addEventListener('click', closeMenu);
          }}
        >
          {node.name}
        </div>
        {node.children && renderTree(node.children)}
      </div>
    ));
  };

  return (
    <div className="w-1/3 p-4 border-r">
      <div className="flex space-x-2 mb-4">
        <button className="bg-indigo-500 text-white p-2 rounded" onClick={() => onAddBefore(null)}>Add Before</button>
        <button className="bg-indigo-500 text-white p-2 rounded" onClick={() => onAddAfter(null)}>Add After</button>
        <button className="bg-indigo-500 text-white p-2 rounded" onClick={() => onAddSubmenu(null)}>Add Submenu</button>
        <button className="bg-blue-500 text-white p-2 rounded">Save</button>
      </div>
      <div className="tree-container">
        {renderTree(menuData)}
      </div>
    </div>
  );
};

export default MenuTree;