import React from 'react';
import type { Story } from '../types';

interface StoriesBlockProps {
  stories: Story[];
  logo: string;
  onStorySelect: (storyId: number) => void;
}

// This component is no longer used directly. 
// The logic has been integrated into FloatingHeader for a more streamlined design.
export const StoriesBlock: React.FC<StoriesBlockProps> = () => {
  return null;
};