import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TextInputComponent } from './text-input.component';

const meta: Meta<TextInputComponent> = {
  title: 'Atomic Design/Organisms/Text Input',
  component: TextInputComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<TextInputComponent>;

export const Empty: Story = {
  args: {
    label: 'Texto',
    placeholder: 'Escreva algo',
    limit: 280,
    maxlength: 280,
    value: '',
  },
};

export const Filled: Story = {
  args: {
    label: 'Texto',
    placeholder: 'Escreva algo',
    limit: 280,
    maxlength: 280,
    value: 'Texto de exemplo para o organismo completo.',
  },
};
