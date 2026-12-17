import { effect, Injectable, Service, signal } from '@angular/core';
import { EmailVersion } from './email-preview/email-preview.component';

const STORAGE_KEY = 'writer-tool-box:state';

@Injectable({
  providedIn: 'root',
})
export class WriterStateService {

  // contador
  public readonly countText = signal<string>('');
  public readonly countLimit = signal<number>(30);

  // wpp
  public readonly wppMessage = signal<string>('');
  public readonly wppPrimaryButton = signal<string>('');
  public readonly wppSecondaryButton = signal<string>('');
  public readonly wppLimitMessage = signal<number>(350);
  public readonly wppLimitButtonOne = signal<number>(20);
  public readonly wppLimitButtonTwo = signal<number>(20);

  // e-mail
  public readonly emails = signal<EmailVersion[]>([
    { nameEmpresa: '', headerText: '', preHeaderText: '' },
  ]);
  public readonly emailLimitName = signal<number>(30);
  public readonly emailLimitHeader = signal<number>(45);
  public readonly emailLimitPreHeader = signal<number>(80);

  // push
  public readonly pushTitle = signal<string>('');
  public readonly pushBody = signal<string>('');
  public readonly pushLimitTitle = signal<number>(40);
  public readonly pushLimitBody = signal<number>(100);

  constructor() {
    this.restoreFromStorage();

    // salva automaticamente no localStorage sempre que qualquer signal mudar
    effect(() => {
      const snapshot = {
        countText: this.countText(),
        countLimit: this.countLimit(),
        wppMessage: this.wppMessage(),
        wppPrimaryButton: this.wppPrimaryButton(),
        wppSecondaryButton: this.wppSecondaryButton(),
        wppLimitMessage: this.wppLimitMessage(),
        wppLimitButtonOne: this.wppLimitButtonOne(),
        wppLimitButtonTwo: this.wppLimitButtonTwo(),
        emails: this.emails(),
        emailLimitName: this.emailLimitName(),
        emailLimitHeader: this.emailLimitHeader(),
        emailLimitPreHeader: this.emailLimitPreHeader(),
        pushTitle: this.pushTitle(),
        pushBody: this.pushBody(),
        pushLimitTitle: this.pushLimitTitle(),
        pushLimitBody: this.pushLimitBody(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    });
  }

  private restoreFromStorage(): void {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    try {
      const data = JSON.parse(raw);

      if (typeof data.countText === 'string') this.countText.set(data.countText);
      if (typeof data.countLimit === 'number') this.countLimit.set(data.countLimit);

      if (typeof data.wppMessage === 'string') this.wppMessage.set(data.wppMessage);
      if (typeof data.wppPrimaryButton === 'string') this.wppPrimaryButton.set(data.wppPrimaryButton);
      if (typeof data.wppSecondaryButton === 'string') this.wppSecondaryButton.set(data.wppSecondaryButton);
      if (typeof data.wppLimitMessage === 'number') this.wppLimitMessage.set(data.wppLimitMessage);
      if (typeof data.wppLimitButtonOne === 'number') this.wppLimitButtonOne.set(data.wppLimitButtonOne);
      if (typeof data.wppLimitButtonTwo === 'number') this.wppLimitButtonTwo.set(data.wppLimitButtonTwo);

      if (Array.isArray(data.emails) && data.emails.length > 0) this.emails.set(data.emails);
      if (typeof data.emailLimitName === 'number') this.emailLimitName.set(data.emailLimitName);
      if (typeof data.emailLimitHeader === 'number') this.emailLimitHeader.set(data.emailLimitHeader);
      if (typeof data.emailLimitPreHeader === 'number') this.emailLimitPreHeader.set(data.emailLimitPreHeader);

      if (typeof data.pushTitle === 'string') this.pushTitle.set(data.pushTitle);
      if (typeof data.pushBody === 'string') this.pushBody.set(data.pushBody);
      if (typeof data.pushLimitTitle === 'number') this.pushLimitTitle.set(data.pushLimitTitle);
      if (typeof data.pushLimitBody === 'number') this.pushLimitBody.set(data.pushLimitBody);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
}
