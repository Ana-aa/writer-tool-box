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

  protected onKeydown(event: KeyboardEvent): void {
    const isModifierPressed = event.ctrlKey || event.metaKey;
    if (!isModifierPressed) return;

    const key = event.key.toLowerCase();
    const wrapperMap: Record<string, string> = {
      b: '*',
      i: '_',
      s: '~',
    };

    const wrapper = wrapperMap[key];
    if (!wrapper) return;

    event.preventDefault(); // evita salvar página no Ctrl+S ou abrir barra do navegador

    const textarea = event.target as HTMLTextAreaElement;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentValue = this.value();

    const selectedText = currentValue.slice(start, end);
    const before = currentValue.slice(0, start);
    const after = currentValue.slice(end);

    // monta o novo texto com os símbolos ao redor da seleção
    const newValue = `${before}${wrapper}${selectedText}${wrapper}${after}`;
    this.value.set(newValue);

    // restaura o cursor / seleção após o Angular atualizar o DOM
    requestAnimationFrame(() => {
      textarea.focus();
      if (selectedText.length > 0) {
        // mantém o texto selecionado dentro dos símbolos
        textarea.setSelectionRange(start + 1, end + 1);
      } else {
        // se não tinha nada selecionado, coloca o cursor no meio: *|*
        textarea.setSelectionRange(start + 1, start + 1);
      }
    });
  }  
}
