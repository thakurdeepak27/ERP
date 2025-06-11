'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
} from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';


interface MenuItem {
  text: string;
  icon: React.ReactNode;
  path: string;
}

interface SidebarProps {
  menuItems: MenuItem[];
  currentPath: string;
  onLogout: () => Promise<void>;
}

export function Sidebar({ menuItems, currentPath, onLogout }: SidebarProps) {


  return (
    <>
    <div>
      <h1>Sidebar</h1>
    </div>
    </> 
  );
} 