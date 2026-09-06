import type { Meta, StoryObj } from '@storybook/angular-vite';

import { ResultCharComponent } from './result-char.component';

const meta: Meta<ResultCharComponent> = {
  title: 'Atomic Design/Atoms/Result Char',
  component: ResultCharComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ResultCharComponent>;

export const WithinLimit: Story = {
  args: {
    value: 'Texto curto',
    limit: 280,
  },
};

export const NearLimit: Story = {
  args: {
    value: 'Este texto representa um conteúdo próximo do limite permitido.',
    limit: 70,
  },
};

export const OverLimit: Story = {
  args: {
    value: 'Este conteúdo ultrapassa o limite configurado.',
    limit: 20,
  },
};
