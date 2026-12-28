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
    { label: 'Contador', route: '/count-caracter' },
    { label: 'Push', route: '/push-preview' },
    { label: 'E-mail', route: '/email-preview' },
    { label: 'WhatsApp', route: '/whatsapp-preview' },
  ];
}
