import { Component, computed, inject, signal } from '@angular/core';
import { TextInputComponent } from '../atomic-design/organismos/text-input/text-input.component';
import { ButtonClearComponent } from '../atomic-design/atomos/button-clear/button-clear.component';
import { DevicePreview } from '../device-preview/device-frame.component';
import { WriterStateService } from '../writer-state.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-whatsapp-preview',
  imports: [ TextInputComponent, ButtonClearComponent, DevicePreview],
  templateUrl: './whatsapp-preview.component.html',
  styleUrl: './whatsapp-preview.component.scss',
})
export class WhatsappPreviewComponent {
  private readonly state = inject(WriterStateService);
  private readonly sanitizer = inject(DomSanitizer);

  public readonly message = this.state.wppMessage;
  public readonly primaryButton = this.state.wppPrimaryButton;
  public readonly secondaryButton = this.state.wppSecondaryButton;

  public readonly limitMessage = this.state.wppLimitMessage;
  public readonly limitButtonOne = this.state.wppLimitButtonOne;
  public readonly limitButtonTwo = this.state.wppLimitButtonTwo;

  public readonly isExpanded = signal<boolean>(false);
  public readonly copied = signal<boolean>(false);

  // referência visual para simular o "Ler mais" do WhatsApp.
  public readonly isTruncated = computed(() => this.message().length > 350);


  public readonly previewMessage = computed(() => {
    const text = this.message().trim();
    if (!text) return 'Sua mensagem aparecerá aqui conforme você digita.';
    if (this.isExpanded() || !this.isTruncated()) return text;
    return text.slice(0, 350) + '...';
  });

  public readonly formattedPreviewMessage = computed<SafeHtml>(() => {
    const rawText = this.previewMessage();

    const escaped = rawText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const formatted = escaped
      .replace(/\*(.*?)\*/g, '<strong>$1</strong>') // *negrito*
      .replace(/_(.*?)_/g, '<em>$1</em>')           // _itálico_
      .replace(/~(.*?)~/g, '<del>$1</del>')         // ~tachado~
      .replace(/\n/g, '<br>');                      // quebras de linha

    return this.sanitizer.bypassSecurityTrustHtml(formatted);
  });

  public readonly showReadMore = computed(() => this.message().length > 350);

  protected toggleReadMore(): void {
    this.isExpanded.update((value) => !value);
  }

  protected clearWpp(): void {
    this.message.set('');
    this.primaryButton.set('');
    this.secondaryButton.set('');
    this.limitMessage.set(350);
    this.limitButtonOne.set(20);
    this.limitButtonTwo.set(20);
    this.copied.set(false);
    this.isExpanded.set(false);
  }

  protected async copyMessage(): Promise<void> {
    if (!this.message()) return;

    await navigator.clipboard.writeText(this.message());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
