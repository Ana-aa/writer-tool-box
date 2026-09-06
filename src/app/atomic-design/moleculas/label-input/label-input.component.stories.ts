import type { Meta, StoryObj } from '@storybook/angular-vite';

import { LabelInputComponent } from './label-input.component';

const meta: Meta<LabelInputComponent> = {
  title: 'Atomic Design/Molecules/Label Input',
  component: LabelInputComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<LabelInputComponent>;

export const Default: Story = {
  args: {
    label: 'Mensagem',
    placeholder: 'Digite sua mensagem',
    inputId: 'storybook-message',
    maxlength: 280,
  },
};

export const Filled: Story = {
  args: {
    label: 'Mensagem',
    placeholder: 'Digite sua mensagem',
    inputId: 'storybook-message-filled',
    value: 'Mensagem preenchida',
    maxlength: 280,
  },
};
