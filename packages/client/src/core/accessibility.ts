export type AgeBand = 'cp' | 'ce1_ce2' | 'cm1_cm2';

export interface AccessibilityProfile {
  ageBand: AgeBand;
  fontSizePx: number;
  lineHeight: number;
  letterSpacingEm: number;
  wordSpacingEm: number;
  calmMode: boolean;
  reducedMotion: boolean;
  soundEnabled: boolean;
  noDragDropAlternative: boolean;
  noCollectionMode: boolean;
}

export function createDysTdahPreset(ageBand: AgeBand): AccessibilityProfile {
  return {
    ageBand,
    fontSizePx: ageBand === 'cp' ? 24 : 22,
    lineHeight: 1.7,
    letterSpacingEm: 0.06,
    wordSpacingEm: 0.16,
    calmMode: true,
    reducedMotion: true,
    soundEnabled: true,
    noDragDropAlternative: true,
    noCollectionMode: false,
  };
}

export function applyAccessibilityToDocument(doc: Document, profile: AccessibilityProfile): void {
  const root = doc.documentElement;
  root.style.fontSize = `${Math.max(20, profile.fontSizePx)}px`;
  root.style.lineHeight = String(Math.max(1.5, profile.lineHeight));
  root.style.letterSpacing = `${profile.letterSpacingEm}em`;
  root.style.wordSpacing = `${profile.wordSpacingEm}em`;
  root.dataset.calmMode = profile.calmMode ? 'true' : 'false';
  root.dataset.reducedMotion = profile.reducedMotion ? 'true' : 'false';
  root.dataset.ageBand = profile.ageBand;
}
