import { Component, computed, input, signal } from '@angular/core';

export type CharStatus = 'ok' | 'warning' | 'danger';
@Component({
  selector: 'app-result-char',
  imports: [],
  templateUrl: './result-char.component.html',
  styleUrl: './result-char.component.scss',
})
export class ResultCharComponent {
  public readonly limit = input(0, {
    transform: (value: number) => Math.max(0, value),
  });
  public readonly value = input<string>('');

  public readonly suffix = input<string>('');

  public readonly showLimitCaracter = input<boolean>(true);
  public readonly showCaracter = input<boolean>(false);

  protected readonly charCount = computed(() => this.value().length);

  protected readonly status = computed<CharStatus>(() => {
    const limit = this.limit();

    if (limit === 0) return 'ok';
    if (this.charCount() > limit) return 'danger';
    if (this.charCount() >= limit * 0.8) return 'warning';
    return 'ok';
  });
}
