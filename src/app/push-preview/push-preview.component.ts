import { Component, computed, inject, signal } from '@angular/core';
import { DevicePreview } from '../device-preview/device-frame.component';
import { TextInputComponent } from '../atomic-design/organismos/text-input/text-input.component';
import { ButtonClearComponent } from '../atomic-design/atomos/button-clear/button-clear.component';
import { WriterStateService } from '../writer-state.service';

@Component({
  selector: 'app-push-preview',
  imports: [TextInputComponent, ButtonClearComponent, DevicePreview],
  templateUrl: './push-preview.component.html',
  styleUrl: './push-preview.component.scss',
})
export class PushPreview {
  private readonly state = inject(WriterStateService);

  readonly title = this.state.pushTitle;
  readonly body = this.state.pushBody;
  readonly limitTitle = this.state.pushLimitTitle;
  readonly limitBody = this.state.pushLimitBody;

  readonly isExpanded = signal<boolean>(false);
  readonly copied = signal<boolean>(false);

  readonly previewTitle = computed(() => {
    const text = this.title().trim();
    return text || 'Título do push';
  });

  readonly previewBody = computed(() => {
    const text = this.body().trim();
    return text || 'A mensagem do push aparecerá aqui conforme você digita.';
  });

  readonly showWarning = computed(
    () => !this.isExpanded() && (this.title().length >= 25 || this.body().length >= 55)
  );

  protected toggleExpanded(): void {
    this.isExpanded.update((value) => !value);
  }

  protected clearPush(): void {
    this.title.set('');
    this.body.set('');
    this.limitTitle.set(30);
    this.limitBody.set(94);
    this.isExpanded.set(false);
    this.copied.set(false);
  }

  protected async copyPush(): Promise<void> {
    const content = [this.title(), this.body()].filter(Boolean).join('\n');
    if (!content) return;

    await navigator.clipboard.writeText(content);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}