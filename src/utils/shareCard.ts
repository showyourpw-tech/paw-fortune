const IN_APP_UA_REGEX =
  /KAKAOTALK|Instagram|Barcelona|Threads|NAVER\(|Line\/|FBAN|FBAV|FB_IAB|DaumApps|Whale\/.*Mobile.*; wv\)|; wv\)/i;

export function isInAppBrowser(userAgent: string): boolean {
  if (!userAgent) return false;
  return IN_APP_UA_REGEX.test(userAgent);
}

export interface NavigatorShareLike {
  share?: (data: ShareData) => Promise<void>;
  canShare?: (data?: ShareData) => boolean;
}

export function canUseNativeFileShare(
  nav: NavigatorShareLike | undefined,
  file: File
): boolean {
  if (!nav || typeof nav.share !== 'function') return false;
  if (typeof nav.canShare !== 'function') return false;
  try {
    return nav.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export function canSupportWebShareFiles(nav: NavigatorShareLike | undefined): boolean {
  if (!nav || typeof nav.share !== 'function' || typeof nav.canShare !== 'function') {
    return false;
  }
  if (typeof File === 'undefined') return false;
  try {
    const probe = new File([''], 'probe.png', { type: 'image/png' });
    return nav.canShare({ files: [probe] });
  } catch {
    return false;
  }
}

export function buildCardFilename(dogName: string): string {
  const safeName = dogName.replace(/[^a-zA-Z0-9가-힣_-]/g, '') || 'pup';
  return `${safeName}_paw_fortune.png`;
}
