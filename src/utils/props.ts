import React from 'react';

export interface tableContainerProps {
  data: React.ReactNode; // Rows should be React nodes
  header: string[]; // Header should be an array of strings
}
