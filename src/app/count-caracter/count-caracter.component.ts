import { Component, ViewChild, ElementRef, input, model, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { ConfigurationCountComponent } from '../configuration/configuration-count.component';
import { ButtonClearComponent } from '../atomic-design/atomos/button-clear/button-clear.component';
import { TextInputComponent } from '../atomic-design/organismos/text-input/text-input.component';
import { ResultCharComponent } from '../atomic-design/atomos/result-char/result-char.component';

export type BarStatus = 'ok' | 'warning' | 'danger';
@Component({
  selector: 'app-count-caracter',
  imports: [ ButtonClearComponent, TextInputComponent, ResultCharComponent],
  templateUrl: './count-caracter.component.html',
  styleUrl: './count-caracter.component.scss',
})
export class CountCaracterComponent {
  public readonly text = signal<string>('');
  public readonly characterLimit = signal<number>(2000);
  public readonly copied = signal<boolean>(false);

  public readonly charCount = computed(() => this.text().length);

  public readonly charsWithoutSpaces = computed(() =>
    this.text().replace(/\s/g, '').length
  );

  public readonly wordCount = computed(() => {
    const trimmed = this.text().trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  });

  public readonly readingTime = computed(() => {
    const words = this.wordCount();
    if (words === 0) return '0s';

    const seconds = Math.max(1, Math.ceil((words / 200) * 60));
    if (seconds < 60) return `${seconds}s`;

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
  });

  public readonly barPercentage = computed(() => {
    const limit = this.characterLimit();
    if (limit <= 0) return this.charCount() > 0 ? 100 : 0;
    return Math.min(100, (this.charCount() / limit) * 100);
  });
  
  public readonly barStatus = computed<BarStatus>(() => {
    const count = this.charCount();
    const limit = this.characterLimit();

    if (count > limit) {
      return 'danger';
    }
    if (count >= limit * 0.8) {
      return 'warning';
    }
    return 'ok';
  });

  protected onLimitChange(newLimit: number): void {
    this.characterLimit.set(Math.max(0, newLimit));
  }

  protected clearCount(): void {
    this.text.set('');
    this.characterLimit.set(30);
  }

  protected async copyText(): Promise<void> {
    if (!this.text()) return;

    await navigator.clipboard.writeText(this.text());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
