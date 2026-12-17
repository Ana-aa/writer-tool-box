import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly navItems: readonly NavItem[] = [
    { label: 'Contador de caracteres', route: '/count-caracter' },
    { label: 'Preview de push', route: '/push-preview' },
    { label: 'Preview de e-mail', route: '/email-preview' },
    { label: 'Preview de WhatsApp', route: '/whatsapp-preview' },
  ];
}
