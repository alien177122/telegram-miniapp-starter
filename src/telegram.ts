// Telegram WebApp helpers
declare global {
  interface Window {
    Telegram?: { WebApp: TelegramWebApp };
  }
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: { id: number; first_name: string; last_name?: string; username?: string; language_code?: string; is_premium?: boolean };
    start_param?: string;
    auth_date?: number;
    hash?: string;
  };
  version: string;
  platform: string;
  colorScheme: "light" | "dark";
  themeParams: Record<string, string>;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
  BackButton: { show(): void; hide(): void; onClick(cb: () => void): void; offClick(cb: () => void): void };
  MainButton: { text: string; color: string; textColor: string; isVisible: boolean; isActive: boolean; show(): void; hide(): void; enable(): void; disable(): void; showProgress(leaveActive?: boolean): void; hideProgress(): void; onClick(cb: () => void): void; offClick(cb: () => void): void };
  HapticFeedback: { impactOccurred(style: "light" | "medium" | "heavy" | "rigid" | "soft"): void; notificationOccurred(type: "error" | "success" | "warning"): void; selectionChanged(): void };
  ready(): void;
  expand(): void;
  close(): void;
  sendData(data: string): void;
  openLink(url: string): void;
  openTelegramLink(url: string): void;
  showPopup(params: { title?: string; message: string; buttons?: { id?: string; type?: string; text?: string }[] }, cb?: (id: string) => void): void;
  showAlert(message: string, cb?: () => void): void;
  showConfirm(message: string, cb?: (ok: boolean) => void): void;
  setHeaderColor(color: string): void;
  setBackgroundColor(color: string): void;
  enableClosingConfirmation(): void;
  disableClosingConfirmation(): void;
}

export function getWebApp(): TelegramWebApp | null {
  return window.Telegram?.WebApp ?? null;
}

export function isTelegram(): boolean {
  return !!window.Telegram?.WebApp?.initData;
}

export function initTelegram(): void {
  const wa = getWebApp();
  if (!wa) return;
  wa.ready();
  wa.expand();
  // apply theme
  document.documentElement.dataset.theme = wa.colorScheme;
  if (wa.themeParams.bg_color) {
    wa.setBackgroundColor(wa.themeParams.bg_color);
  }
  if (wa.themeParams.header_bg_color) {
    wa.setHeaderColor(wa.themeParams.header_bg_color);
  }
}

export function getUser() {
  return getWebApp()?.initDataUnsafe?.user ?? null;
}

export function haptic(style: "light" | "medium" | "heavy" = "medium") {
  getWebApp()?.HapticFeedback?.impactOccurred(style);
}