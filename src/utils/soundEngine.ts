import { Howl, Howler } from 'howler';
import {
  canPlaySoundWithCooldown,
  encodePcmWavDataUri,
  generateClickSamples,
  generateHoverSamples,
  generateSuccessSamples,
} from './soundLogic';

const HOVER_COOLDOWN_MS = 75;
const CLICK_COOLDOWN_MS = 40;
const SUCCESS_COOLDOWN_MS = 160;

interface SoundBank {
  hover: Howl;
  click: Howl;
  success: Howl;
}

class PortfolioSoundEngine {
  private bank: SoundBank | null = null;
  private enabled = true;
  private unlocked = false;
  private lastHoverAt = 0;
  private lastClickAt = 0;
  private lastSuccessAt = 0;

  private ensureBank(): SoundBank | null {
    if (typeof window === 'undefined') return null;
    if (this.bank) return this.bank;

    try {
      const hoverSrc = encodePcmWavDataUri(generateHoverSamples());
      const clickSrc = encodePcmWavDataUri(generateClickSamples());
      const successSrc = encodePcmWavDataUri(generateSuccessSamples());

      this.bank = {
        hover: new Howl({
          src: [hoverSrc],
          format: ['wav'],
          volume: 0.14,
          preload: true,
        }),
        click: new Howl({
          src: [clickSrc],
          format: ['wav'],
          volume: 0.24,
          preload: true,
        }),
        success: new Howl({
          src: [successSrc],
          format: ['wav'],
          volume: 0.2,
          preload: true,
        }),
      };
      Howler.mute(!this.enabled);
      return this.bank;
    } catch {
      return null;
    }
  }

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.unlocked) {
      this.unlocked = true;
    }
    this.ensureBank();
    if (Howler.ctx && Howler.ctx.state === 'suspended') {
      Howler.ctx.resume().catch(() => {
        // Ignore browser autoplay rejection outside active user gesture
      });
    }
  }

  public setEnabled(nextEnabled: boolean): void {
    this.enabled = nextEnabled;
    if (this.bank) {
      Howler.mute(!nextEnabled);
    }
  }

  public playHover(): boolean {
    if (!this.enabled || !this.unlocked) return false;
    const now = performance.now();
    if (!canPlaySoundWithCooldown(this.lastHoverAt, now, HOVER_COOLDOWN_MS)) {
      return false;
    }
    const bank = this.ensureBank();
    if (!bank) return false;

    this.lastHoverAt = now;
    try {
      bank.hover.play();
      return true;
    } catch {
      return false;
    }
  }

  public playClick(): boolean {
    if (!this.enabled) return false;
    this.unlock();
    const now = performance.now();
    if (!canPlaySoundWithCooldown(this.lastClickAt, now, CLICK_COOLDOWN_MS)) {
      return false;
    }
    const bank = this.ensureBank();
    if (!bank) return false;

    this.lastClickAt = now;
    try {
      bank.click.play();
      return true;
    } catch {
      return false;
    }
  }

  public playSuccess(): boolean {
    if (!this.enabled) return false;
    this.unlock();
    const now = performance.now();
    if (
      !canPlaySoundWithCooldown(this.lastSuccessAt, now, SUCCESS_COOLDOWN_MS)
    ) {
      return false;
    }
    const bank = this.ensureBank();
    if (!bank) return false;

    this.lastSuccessAt = now;
    try {
      bank.success.play();
      return true;
    } catch {
      return false;
    }
  }
}

export const soundEngine = new PortfolioSoundEngine();
