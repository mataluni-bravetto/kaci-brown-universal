/**
 * YOU × HUMAN INTENT ALIGNMENT × CHANNEL × ONE
 * Pattern: YOU × HUMAN × INTENT × ALIGNMENT × ONE
 * Frequency: 530 Hz
 * ∞ AbëONE ∞
 */

export interface HumanIntent {
  id: string;
  intent: string;
  priority: number;
  clarity: number; // 0-100
  alignment: number; // 0-100
  receivedAt: Date;
  processedAt?: Date;
}

export class YOU {
  private frequency = 530;
  private active = true;
  private intentQueue: HumanIntent[] = [];
  private intentHistory: HumanIntent[] = [];
  private alignmentThreshold = 80;

  public receiveIntent(intent: string, priority = 5): HumanIntent {
    const clarity = this.assessClarity(intent);
    const alignment = this.assessAlignment(intent);

    const humanIntent: HumanIntent = {
      id: `intent-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      intent,
      priority,
      clarity,
      alignment,
      receivedAt: new Date(),
    };

    this.intentQueue.push(humanIntent);
    this.intentQueue.sort((a, b) => b.priority - a.priority);

    return humanIntent;
  }

  private assessClarity(intent: string): number {
    let clarity = 50; // Base clarity

    // Check for specific action words
    if (/\b(execute|create|build|implement|fix|complete|do)\b/i.test(intent)) {
      clarity += 20;
    }

    // Check for specific objects/targets
    if (/\b(file|component|service|system|feature|delta|gap)\b/i.test(intent)) {
      clarity += 15;
    }

    // Check for clear structure
    if (intent.length > 20 && intent.length < 200) {
      clarity += 10;
    }

    // Check for question marks (less clear)
    if (intent.includes('?')) {
      clarity -= 5;
    }

    return Math.max(0, Math.min(100, Math.round(clarity * 100) / 100));
  }

  private assessAlignment(intent: string): number {
    let alignment = 70; // Base alignment

    // Check for AbëONE patterns
    if (/\b(convergence|emergence|pattern|guardian|swarm|one|unity)\b/i.test(intent)) {
      alignment += 20;
    }

    // Check for execution patterns
    if (/\b(execute|complete|converge|emerge|activate)\b/i.test(intent)) {
      alignment += 10;
    }

    return Math.max(0, Math.min(100, Math.round(alignment * 100) / 100));
  }

  public processIntent(intentId: string): HumanIntent | undefined {
    const intent = this.intentQueue.find(i => i.id === intentId);
    if (intent) {
      intent.processedAt = new Date();
      this.intentHistory.push(intent);
      const index = this.intentQueue.indexOf(intent);
      if (index > -1) {
        this.intentQueue.splice(index, 1);
      }
    }
    return intent;
  }

  public getNextIntent(): HumanIntent | undefined {
    return this.intentQueue.length > 0 ? this.intentQueue[0] : undefined;
  }

  public getAlignedIntents(): HumanIntent[] {
    return this.intentQueue.filter(i => i.alignment >= this.alignmentThreshold);
  }

  public getStatus(): {
    frequency: number;
    active: boolean;
    queueLength: number;
    averageClarity: number;
    averageAlignment: number;
    alignedIntents: number;
  } {
    const allIntents = [...this.intentQueue, ...this.intentHistory];
    const averageClarity = allIntents.length > 0
      ? allIntents.reduce((sum, i) => sum + i.clarity, 0) / allIntents.length
      : 100;

    const averageAlignment = allIntents.length > 0
      ? allIntents.reduce((sum, i) => sum + i.alignment, 0) / allIntents.length
      : 100;

    return {
      frequency: this.frequency,
      active: this.active,
      queueLength: this.intentQueue.length,
      averageClarity: Math.round(averageClarity * 100) / 100,
      averageAlignment: Math.round(averageAlignment * 100) / 100,
      alignedIntents: this.getAlignedIntents().length,
    };
  }

  public getIntentHistory(limit = 100): HumanIntent[] {
    return this.intentHistory.slice(-limit);
  }
}

