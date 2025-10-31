import { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import MenuTree from './components/MenuTree';
import MenuAttributes from './components/MenuAttributes';
import './App.css';

function App() {
  const [menuData, setMenuData] = useState([
    { id: 1, name: 'Home', code: 'home', url: '/', children: [] },
    { id: 2, name: 'Products', code: 'products', url: '/products', children: [] },
    { id: 3, name: 'About', code: 'about', url: '/about', children: [] },
  ]);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleAddBefore = (item) => {
    const newItem = { id: Date.now(), name: 'New Menu', code: 'new-menu', url: '/new-menu', children: [] };
    const updatedMenuData = [...menuData];
    const index = updatedMenuData.findIndex((i) => i.id === item.id);
    updatedMenuData.splice(index, 0, newItem);
    setMenuData(updatedMenuData);
    setSelectedItem(newItem);
  };

  const handleAddAfter = (item) => {
    const newItem = { id: Date.now(), name: 'New Menu', code: 'new-menu', url: '/new-menu', children: [] };
    const updatedMenuData = [...menuData];
    const index = updatedMenuData.findIndex((i) => i.id === item.id);
    updatedMenuData.splice(index + 1, 0, newItem);
    setMenuData(updatedMenuData);
    setSelectedItem(newItem);
  };

  const handleAddSubmenu = (item) => {
    const newItem = { id: Date.now(), name: 'New Submenu', code: 'new-submenu', url: '/new-submenu', children: [] };
    const updatedMenuData = [...menuData];
    const index = updatedMenuData.findIndex((i) => i.id === item.id);
    if (!updatedMenuData[index].children) {
      updatedMenuData[index].children = [];
    }
    updatedMenuData[index].children.push(newItem);
    setMenuData(updatedMenuData);
    setSelectedItem(newItem);
  };

  const handleDelete = (item) => {
    const updatedMenuData = [...menuData];
    const index = updatedMenuData.findIndex((i) => i.id === item.id);
    updatedMenuData.splice(index, 1);
    setMenuData(updatedMenuData);
    setSelectedItem(null);
  };

  const handleAttributeChange = (key, value) => {
    const updatedMenuData = [...menuData];
    const index = updatedMenuData.findIndex((i) => i.id === selectedItem.id);
    updatedMenuData[index][key] = value;
    setMenuData(updatedMenuData);
    setSelectedItem({ ...selectedItem, [key]: value });
  };

  const moveItem = (draggedId, targetId) => {
    const updatedMenuData = [...menuData];
    const draggedIndex = updatedMenuData.findIndex((item) => item.id === draggedId);
    const targetIndex = updatedMenuData.findIndex((item) => item.id === targetId);
    const [draggedItem] = updatedMenuData.splice(draggedIndex, 1);
    updatedMenuData.splice(targetIndex, 0, draggedItem);
    setMenuData(updatedMenuData);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen">
        <MenuTree
          menuData={menuData}
          onAddBefore={handleAddBefore}
          onAddAfter={handleAddAfter}
          onAddSubmenu={handleAddSubmenu}
          onDelete={handleDelete}
          onSelect={setSelectedItem}
          selectedNodeId={selectedItem?.id}
          moveItem={moveItem}
        />
        <MenuAttributes
          selectedItem={selectedItem}
          onAttributeChange={handleAttributeChange}
        />
      </div>
    </DndProvider>
  );
}

export default App;
