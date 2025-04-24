import React from 'react';

export interface tableContainerProps {
  data: React.ReactNode; // Rows should be React nodes
  header: string[]; // Header should be an array of strings
}
export interface modalProps {
  isOpen: boolean;
  title: string;
  description: string;
  children: React.ReactNode;
  onOpenChange: (open: boolean) => void;
}
