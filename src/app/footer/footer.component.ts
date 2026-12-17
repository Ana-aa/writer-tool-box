import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly email = 'toolboxwriter@gmail.com';
  readonly copied = signal<boolean>(false);

  protected async copyEmail(): Promise<void> {
    await navigator.clipboard.writeText(this.email);
    this.copied.set(true);

    setTimeout(() => this.copied.set(false), 2000);
  }
}