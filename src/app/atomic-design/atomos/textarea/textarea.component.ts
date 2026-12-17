import { Component, input, model } from '@angular/core';
@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrl: './textarea.component.scss',
})
export class TextareaComponent {
  readonly placeholder = input('');
  readonly value = model<string>('');

  readonly id = input<string>('');

  protected onInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    const newValue = target.value;

    this.value.set(newValue);
  }
}
