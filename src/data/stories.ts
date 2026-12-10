import { Story } from '../types/story';
import { storiesPart1 } from './storiesPart1';
import { storiesPart2 } from './storiesPart2';
import { storiesPart3 } from './storiesPart3';

export const STORIES: Story[] = [
  ...storiesPart1,
  ...storiesPart2,
  ...storiesPart3,
];
