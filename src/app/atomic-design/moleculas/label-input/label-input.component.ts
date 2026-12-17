import { Component, input, model } from '@angular/core';
import { TextareaComponent } from '../../atomos/textarea/textarea.component';

@Component({
  selector: 'app-label-input',
  imports: [TextareaComponent],
  templateUrl: './label-input.component.html',
  styleUrl: './label-input.component.scss',
})
export class LabelInputComponent {
  readonly label = input<string>('');
  readonly placeholder = input('');
  readonly value = model<string>('');

  private static nextId = 0;
  readonly id = input<string>(`wtb-input-${++LabelInputComponent.nextId}`);
}
