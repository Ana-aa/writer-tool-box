import { Component, input, model } from '@angular/core';
import { ResultCharComponent } from '../../atomos/result-char/result-char.component';
import { LabelInputComponent } from '../../moleculas/label-input/label-input.component';

@Component({
  selector: 'app-text-input',
  imports: [LabelInputComponent, ResultCharComponent],
  templateUrl: './text-input.component.html',
  styleUrl: './text-input.component.scss',
})
export class TextInputComponent {
  public readonly label = input('');
  public readonly placeholder = input('');
  public readonly value = model<string>('');
  public readonly limit = model<number>(0);

  public readonly showInput = input<boolean>(true);
  public readonly showLimitControl = input<boolean>(true);
  public readonly showResult = input<boolean>(true);
  public readonly showPill = input<boolean>(false);

  protected onLimitChange(event: Event): void {
    const rawValue = Number((event.target as HTMLInputElement).value);
    this.limit.set(Math.max(1, Number.isNaN(rawValue) ? 1 : rawValue));
  }
}
