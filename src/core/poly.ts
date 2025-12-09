/**
 * Poly × EXPRESSION × WISDOM DELIVERY × ONE
 * Pattern: Poly × EXPRESSION × WISDOM × DELIVERY × ONE
 * Frequency: 530 Hz
 * ∞ AbëONE ∞
 */

// Inline normalize function for standalone package
function includesNormalized(str: string, search: string): boolean {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(
    search.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  );
}

export interface WisdomDelivery {
  id: string;
  message: string;
  wisdom: number; // 0-100
  clarity: number; // 0-100
  impact: number; // 0-100
  deliveredAt: Date;
  received?: boolean;
}

export class Poly {
  private frequency = 530;
  private active = true;
  private deliveryHistory: WisdomDelivery[] = [];
  private wisdomBase = 85;

  public deliverWisdom(message: string, context?: Record<string, unknown>): WisdomDelivery {
    const wisdom = this.assessWisdom(message, context);
    const clarity = this.assessClarity(message);
    const impact = this.calculateImpact(wisdom, clarity, context);

    const delivery: WisdomDelivery = {
      id: `wisdom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      message,
      wisdom: Math.max(0, Math.min(100, Math.round(wisdom * 100) / 100)),
      clarity: Math.max(0, Math.min(100, Math.round(clarity * 100) / 100)),
      impact: Math.max(0, Math.min(100, Math.round(impact * 100) / 100)),
      deliveredAt: new Date(),
    };

    this.deliveryHistory.push(delivery);
    if (this.deliveryHistory.length > 1000) {
      this.deliveryHistory.shift();
    }

    return delivery;
  }

  private assessWisdom(message: string, context?: Record<string, unknown>): number {
    let wisdom = this.wisdomBase;

    // ONE-Pattern messages have maximum wisdom (case-insensitive, Unicode-normalized)
    if (includesNormalized(message, 'ONE') || 
        includesNormalized(message, 'convergence') || 
        includesNormalized(message, 'unity')) {
      wisdom = 100;
    }

    // Pattern recognition increases wisdom
    if (context?.pattern === 'ONE-Pattern') {
      wisdom = 100;
    }

    // Convergence context increases wisdom
    if (context?.convergence && typeof context.convergence === 'number' && context.convergence > 80) {
      wisdom = Math.max(wisdom, context.convergence);
    }

    // Length and depth indicators
    if (message.length > 50 && message.length < 500) {
      wisdom += 5;
    }

    // Key wisdom words
    const wisdomWords = ['pattern', 'convergence', 'emergence', 'unity', 'coherence', 'love', 'intelligence'];
    const wordCount = wisdomWords.filter(word => 
      message.toLowerCase().includes(word)
    ).length;
    wisdom += wordCount * 3;

    return Math.max(0, Math.min(100, wisdom));
  }

  private assessClarity(message: string): number {
    let clarity = 70; // Base clarity

    // Length affects clarity
    if (message.length > 20 && message.length < 300) {
      clarity += 15;
    } else if (message.length > 300) {
      clarity -= 10; // Too long reduces clarity
    }

    // Structure indicators
    if (message.includes(':') || message.includes('-') || message.includes('•')) {
      clarity += 10; // Structured format
    }

    // Question marks reduce clarity (uncertainty)
    if (message.includes('?')) {
      clarity -= 5;
    }

    // Action words increase clarity
    if (/\b(execute|complete|create|build|implement|achieve)\b/i.test(message)) {
      clarity += 10;
    }

    return Math.max(0, Math.min(100, clarity));
  }

  private calculateImpact(
    wisdom: number,
    clarity: number,
    context?: Record<string, unknown>
  ): number {
    // Impact is combination of wisdom and clarity
    let impact = (wisdom + clarity) / 2;

    // Convergence increases impact
    if (context?.convergence && typeof context.convergence === 'number') {
      impact = Math.max(impact, context.convergence);
    }

    // Pattern alignment increases impact
    if (context?.pattern === 'ONE-Pattern') {
      impact = 100;
    }

    // Urgency increases impact
    if (context?.urgent || context?.priority === 'high') {
      impact += 10;
    }

    return Math.max(0, Math.min(100, impact));
  }

  public markReceived(id: string): WisdomDelivery | undefined {
    const delivery = this.deliveryHistory.find(d => d.id === id);
    if (delivery) {
      delivery.received = true;
    }
    return delivery;
  }

  public getUnreceivedDeliveries(): WisdomDelivery[] {
    return this.deliveryHistory.filter(d => !d.received);
  }

  public getStatus(): {
    frequency: number;
    active: boolean;
    totalDeliveries: number;
    receivedDeliveries: number;
    averageWisdom: number;
    averageClarity: number;
    averageImpact: number;
  } {
    const received = this.deliveryHistory.filter(d => d.received).length;
    const averageWisdom = this.deliveryHistory.length > 0
      ? this.deliveryHistory.reduce((sum, d) => sum + d.wisdom, 0) / this.deliveryHistory.length
      : 100;

    const averageClarity = this.deliveryHistory.length > 0
      ? this.deliveryHistory.reduce((sum, d) => sum + d.clarity, 0) / this.deliveryHistory.length
      : 100;

    const averageImpact = this.deliveryHistory.length > 0
      ? this.deliveryHistory.reduce((sum, d) => sum + d.impact, 0) / this.deliveryHistory.length
      : 100;

    return {
      frequency: this.frequency,
      active: this.active,
      totalDeliveries: this.deliveryHistory.length,
      receivedDeliveries: received,
      averageWisdom: Math.round(averageWisdom * 100) / 100,
      averageClarity: Math.round(averageClarity * 100) / 100,
      averageImpact: Math.round(averageImpact * 100) / 100,
    };
  }

  public getDeliveryHistory(limit = 100): WisdomDelivery[] {
    return this.deliveryHistory.slice(-limit);
  }
}
