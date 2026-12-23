import { Component, input, signal } from '@angular/core';

export type ViewportSize = '375' | '320';
export type FrameApp = 'push' | 'email' | 'whatsapp';

@Component({
  selector: 'app-device-preview',
  imports: [],
  templateUrl: './device-frame.component.html',
  styleUrl: './device-frame.component.scss',
})
export class DevicePreview {
  public readonly label = input<string>('Visualização mobile');
  public readonly app = input<FrameApp>('push');
  public readonly viewport = signal<ViewportSize>('375');

  protected setViewport(size: ViewportSize): void {
    this.viewport.set(size);
  }
}
