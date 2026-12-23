import { Component, input, model, signal } from '@angular/core';

export type ViewportSize = '375' | '320';
export type FrameApp = 'push' | 'email' | 'whatsapp';
export type DeviceMode = 'mobile' | 'desktop';

@Component({
  selector: 'app-device-preview',
  imports: [],
  templateUrl: './device-frame.component.html',
  styleUrl: './device-frame.component.scss',
})
export class DevicePreview {
  public readonly app = input<FrameApp>('push');
  public readonly showDesktopToggle = input<boolean>(false);
  public readonly deviceMode = model<DeviceMode>('mobile');
  public readonly viewport = signal<ViewportSize>('375');

  protected setViewport(size: ViewportSize): void {
    this.viewport.set(size);
  }

  protected setDeviceMode(mode: DeviceMode): void {
    this.deviceMode.set(mode);
  }
}
