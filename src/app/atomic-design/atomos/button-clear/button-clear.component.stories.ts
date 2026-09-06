import type { Meta, StoryObj } from '@storybook/angular-vite';
import { fn } from 'storybook/test';

import { ButtonClearComponent } from './button-clear.component';

const meta: Meta<ButtonClearComponent> = {
  title: 'Atomic Design/Atoms/Button Clear',
  component: ButtonClearComponent,
  tags: ['autodocs'],
  args: {
    action: fn(),
  },
};

export default meta;
type Story = StoryObj<ButtonClearComponent>;

export const Primary: Story = {
  args: {
    label: 'Limpar',
    variant: 'primary',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Limpar',
    disabled: true,
  },
};
