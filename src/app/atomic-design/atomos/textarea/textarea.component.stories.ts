import type { Meta, StoryObj } from '@storybook/angular-vite';

import { TextareaComponent } from './textarea.component';

const meta: Meta<TextareaComponent> = {
  title: 'Atomic Design/Atoms/Textarea',
  component: TextareaComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<TextareaComponent>;

export const Empty: Story = {
  args: {
    placeholder: 'Digite seu texto',
    maxlength: 280,
    value: '',
  },
};

export const Filled: Story = {
  args: {
    placeholder: 'Digite seu texto',
    maxlength: 280,
    value: 'Um texto de exemplo para visualizar o componente.',
  },
};
