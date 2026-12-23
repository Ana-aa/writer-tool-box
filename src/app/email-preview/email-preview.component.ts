import { Component, signal, inject, computed } from '@angular/core';
import { DevicePreview } from '../device-preview/device-frame.component';
import { ButtonClearComponent } from '../atomic-design/atomos/button-clear/button-clear.component';
import { TextInputComponent } from '../atomic-design/organismos/text-input/text-input.component';
import { WriterStateService } from '../writer-state.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export type EmailBlockType = 'text' | 'banner' | 'button' | 'divider';
export type BlockAlign = 'left' | 'center';

export interface EmailBlock {
  id: string;
  type: EmailBlockType;
  content: string; // texto do parágrafo, legenda banner ou texto botão
  url?: string; // url do banner ou do botão
  color?: string; // bg do cta
  align?: string; // BlockAling no text / button
}
export interface EmailVersion {
  nameEmpresa: string;
  headerText: string;
  preHeaderText: string;
  blocks: EmailBlock[];
}

export function createDefaultBlocks(): EmailBlock[] {
  return [
    {
      id: crypto.randomUUID(),
      type: 'text',
      content: 'Olá! Preparamos uma novidade pensada especialmente para você.',
      align: 'left',
    },
    {
      id: crypto.randomUUID(),
      type: 'button',
      content: 'Conhecer novidade',
      color: '#9061F9',
      align: 'center',
    },
  ];
}

@Component({
  selector: 'app-email-preview',
  imports: [ButtonClearComponent, TextInputComponent, DevicePreview],
  templateUrl: './email-preview.component.html',
  styleUrl: './email-preview.component.scss',
})
export class EmailPreview {
  private readonly state = inject(WriterStateService);
  private readonly sanitizer = inject(DomSanitizer);

  public readonly limitName = this.state.emailLimitName;
  public readonly limitHeader = this.state.emailLimitHeader;
  public readonly limitPreHeader = this.state.emailLimitPreHeader;

  public readonly viewMode = this.state.emailViewMode;
  public readonly deviceMode = this.state.emailDeviceMode;
  public readonly mobileWidth = this.state.emailMobileWidth;
  public readonly activeVersion = this.state.emailActiveVersion;

  public readonly emails = this.state.emails;

  public readonly collapsedVersions = signal<boolean[]>([false, false]);

  protected updateField(index: number, field: keyof EmailVersion, value: string): void {
    this.emails.update((list) =>
      list.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  }

  //* Adiciona um novo preview de e-mail, limitando a quantidade máxima de previews a 2 *\\
  protected addNewPreview(): void {
    if (this.emails().length >= 2) return;

    const firstName = this.emails()[0]?.nameEmpresa ?? '';
    this.emails.update((list) => [
      ...list,
      {
        nameEmpresa: firstName,
        headerText: '',
        preHeaderText: '',
        blocks: createDefaultBlocks(),
      },
    ]);

    // recolhe a versãoA e deixa a B aberta no topo
    this.collapsedVersions.set([true, false]);
  }

  // botão para limpar os limites
  protected clearEmails(): void {
    this.emails.set([
      {
        nameEmpresa: '',
        headerText: '',
        preHeaderText: '',
        blocks: createDefaultBlocks(),
      },
    ]);
    this.collapsedVersions.set([false, false]);
    this.limitName.set(30);
    this.limitHeader.set(45);
    this.limitPreHeader.set(80);
    this.activeVersion.set(0);
  }

  protected formatText(rawText: string): SafeHtml {
    if (!rawText) return '';

    const escaped = rawText.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const formatted = escaped
      .replace(/\*(.*?)\*/g, '<strong>$1</strong>') // *negrito*
      .replace(/_(.*?)_/g, '<em>$1</em>') // _itálico_
      .replace(/~(.*?)~/g, '<del>$1</del>') // ~tachado~
      .replace(/\n/g, '<br>'); // quebras de linha

    return this.sanitizer.bypassSecurityTrustHtml(formatted);
  }

  public readonly formattedEmails = computed(() =>
    this.emails().map((email) => ({
      ...email,
      headerHtml: this.formatText(email.headerText),
      preHeaderHtml: this.formatText(email.preHeaderText),
    })),
  );

  protected openEmail(index: number): void {
    this.activeVersion.set(index === 1 ? 1 : 0);
    this.viewMode.set('opened');
  }

  // teste A/B
  protected getVersionLabel(index: number): string {
    return index === 0 ? 'A' : 'B';
  }

  // collapse para testes A/B
  protected toggleVersion(index: number): void {
    this.collapsedVersions.update((states) =>
      states.map((isCollapsed, i) => (i === index ? !isCollapsed : isCollapsed)),
    );
  }

  // email aberto versão do seletor A/B
  protected readonly currentOpenedEmail = computed(() => {
    const list = this.emails();
    const index = this.activeVersion();
    return list[index] ?? list[0];
  });

  protected addBlock(emailIndex: number, type: EmailBlockType): void {
    const newBlock: EmailBlock = {
      id: crypto.randomUUID(),
      type,
      content:
        type === 'text'
          ? 'Escreva seu parágrafo aqui.'
          : type === 'button'
            ? 'Saiba mais'
            : type === 'banner'
              ? 'Descrição da imagem (alt text)'
              : '',
      ...(type === 'button' ? { color: '#9061F9', align: 'center' as BlockAlign } : {}),
      ...(type === 'text' ? { align: 'left' as BlockAlign } : {}),
      ...(type === 'banner' ? { url: '' } : {}),
    };

    this.emails.update((list) =>
      list.map((email, i) =>
        i === emailIndex ? { ...email, blocks: [...email.blocks, newBlock] } : email,
      ),
    );
  }

  protected updateBlock(emailIndex: number, blockId: string, patch: Partial<EmailBlock>): void {
    this.emails.update((list) =>
      list.map((email, i) =>
        i === emailIndex
          ? {
              ...email,
              blocks: email.blocks.map((block) =>
                block.id === blockId ? { ...block, ...patch } : block,
              ),
            }
          : email,
      ),
    );
  }

  protected removeBlock(emailIndex: number, blockId: string): void {
    this.emails.update((list) =>
      list.map((email, i) =>
        i === emailIndex
          ? { ...email, blocks: email.blocks.filter((b) => b.id !== blockId) }
          : email,
      ),
    );
  }

  protected moveBlock(emailIndex: number, blockId: string, direction: -1 | 1): void {
    this.emails.update((list) =>
      list.map((email, i) => {
        if (i !== emailIndex) return email;

        const index = email.blocks.findIndex((b) => b.id === blockId);
        const targetIndex = index + direction;
        if (index < 0 || targetIndex < 0 || targetIndex >= email.blocks.length) {
          return email;
        }

        const nextBlocks = [...email.blocks];
        [nextBlocks[index], nextBlocks[targetIndex]] = [nextBlocks[targetIndex], nextBlocks[index]];
        return { ...email, blocks: nextBlocks };
      }),
    );
  }

  protected alignAllBlocks(emailIndex: number, align: BlockAlign): void {
    this.emails.update((list) =>
      list.map((email, i) =>
        i === emailIndex
          ? {
              ...email,
              blocks: email.blocks.map((block) =>
                block.type === 'text' || block.type === 'button' ? { ...block, align } : block,
              ),
            }
          : email,
      ),
    );
  }

  protected isAllAligned(emailIndex: number, align: BlockAlign): boolean {
    const blocks = this.emails()[emailIndex]?.blocks ?? [];
    const alignable = blocks.filter((block) => block.type === 'text' || block.type === 'button');

    if (alignable.length === 0) return false;

    return alignable.every(
      (block) => (block.align ?? (block.type === 'button' ? 'center' : 'left')) === align,
    );
  }
}
