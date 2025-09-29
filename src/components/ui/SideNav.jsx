import React from 'react';
import { NavLink } from 'react-router-dom';

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block px-4 py-2 rounded-md text-sm ${isActive ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-100'}`
    }
  >
    {children}
  </NavLink>
);

export default function SideNav() {
  return (
    <aside className="w-64 hidden md:block bg-white border-r">
      <div className="p-4 border-b">
        <div className="text-sm text-gray-500">Main</div>
      </div>
      <nav className="p-4 space-y-1">
        <NavItem to="/labs">Labs</NavItem>
        <NavItem to="/labs/new">Create Lab</NavItem>
        <NavItem to="/">Dashboard</NavItem>
      </nav>
    </aside>
  );
}