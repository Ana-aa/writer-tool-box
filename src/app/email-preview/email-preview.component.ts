import { Component, ElementRef, input, output, ViewChild, EventEmitter, signal, inject } from '@angular/core';
import { DevicePreview } from '../device-preview/device-frame.component';
import { ConfigurationCountComponent } from '../configuration/configuration-count.component';
import { FormsModule } from '@angular/forms';
import { ButtonClearComponent } from '../atomic-design/atomos/button-clear/button-clear.component';
import { TextInputComponent } from '../atomic-design/organismos/text-input/text-input.component';
import { WriterStateService } from '../writer-state.service';

export interface EmailVersion {
  nameEmpresa: string;
  headerText: string;
  preHeaderText: string;
}

@Component({
  selector: 'app-email-preview',
  imports: [
    ButtonClearComponent,
    TextInputComponent,
    DevicePreview,
  ],
  templateUrl: './email-preview.component.html',
  styleUrl: './email-preview.component.scss',
})
export class EmailPreview {
  private readonly state = inject(WriterStateService);

  public readonly limitName = this.state.emailLimitName;
  public readonly limitHeader = this.state.emailLimitHeader;
  public readonly limitPreHeader = this.state.emailLimitPreHeader;

  public readonly emails = this.state.emails;

  public readonly collapsedVersions = signal<boolean[]>([false, false]);

  protected updateField(
    index: number,
    field: keyof EmailVersion,
    value: string
  ): void {
    this.emails.update((list) =>
      list.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  //* Adiciona um novo preview de e-mail, limitando a quantidade máxima de previews a 2 *\\
  protected addNewPreview(): void {
    if (this.emails().length >= 2) return;

    const firstName = this.emails()[0]?.nameEmpresa ?? '';
    this.emails.update((list) => [
      ...list,
      { nameEmpresa: firstName, headerText: '', preHeaderText: '' },
    ]);

    // recolhe a versãoA e deixa a B aberta no topo
    this.collapsedVersions.set([true, false]);
  }

  // botão para limpar os limites
  protected clearEmails(): void {
    this.emails.set([{ nameEmpresa: '', headerText: '', preHeaderText: '' }]);
    this.collapsedVersions.set([false, false]);
    this.limitName.set(30);
    this.limitHeader.set(45);
    this.limitPreHeader.set(80);
  }

  // teste A/B
  protected getVersionLabel(index: number): string {
    return index === 0 ? 'A' : 'B';
  }

  // collapse para testes A/B
  protected toggleVersion(index: number): void {
    this.collapsedVersions.update((states) =>
      states.map((isCollapsed, i) => (i === index ? !isCollapsed : isCollapsed))
    );
  }
}
