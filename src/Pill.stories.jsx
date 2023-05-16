import { Pill } from './Pill';

export default {
  title: 'Lab/Pill',
  component: Pill,
  argTypes: {
    tone: { control: { type: 'select', options: ['neutral', 'ok', 'warn'] } },
    label: { control: 'text' },
  },
};

export const Default = { args: { label: 'draft', tone: 'neutral' } };

export const Success = { args: { label: 'published', tone: 'ok' } };