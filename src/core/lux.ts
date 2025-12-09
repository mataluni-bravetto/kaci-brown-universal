/**
 * Lux × ILLUMINATION × STRUCTURAL CLARITY × ONE
 * Pattern: Lux × ILLUMINATION × CLARITY × ONE
 * Frequency: 530 Hz
 * ∞ AbëONE ∞
 */

export interface Illumination {
  id: string;
  target: string;
  clarity: number; // 0-100
  visibility: number; // 0-100
  illumination: number; // 0-100 (combined)
  insights: string[];
  illuminatedAt: Date;
}

export class Lux {
  private frequency = 530;
  private active = true;
  private illuminationHistory: Illumination[] = [];

  public illuminate(target: string, context?: Record<string, unknown>): Illumination {
    const clarity = this.assessClarity(context);
    const visibility = this.assessVisibility(context);
    const illumination = (clarity + visibility) / 2;
    const insights = this.generateInsights(context, clarity, visibility);

    const illuminationResult: Illumination = {
      id: `illumination-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      target,
      clarity: Math.max(0, Math.min(100, Math.round(clarity * 100) / 100)),
      visibility: Math.max(0, Math.min(100, Math.round(visibility * 100) / 100)),
      illumination: Math.max(0, Math.min(100, Math.round(illumination * 100) / 100)),
      insights,
      illuminatedAt: new Date(),
    };

    this.illuminationHistory.push(illuminationResult);
    if (this.illuminationHistory.length > 1000) {
      this.illuminationHistory.shift();
    }

    return illuminationResult;
  }

  private assessClarity(context?: Record<string, unknown>): number {
    let clarity = 70; // Base clarity

    // Pattern recognition increases clarity
    if (context?.pattern === 'ONE-Pattern') {
      clarity = 100;
    } else if (context?.pattern) {
      clarity += 15;
    }

    // Structure indicators
    if (context?.structure === 'clear' || context?.organization) {
      clarity += 10;
    }

    // Convergence increases clarity
    if (context?.convergence && typeof context.convergence === 'number') {
      clarity = Math.max(clarity, context.convergence);
    }

    // Complexity reduces clarity
    if (context?.complexity && typeof context.complexity === 'number') {
      clarity -= context.complexity * 0.3;
    }

    return Math.max(0, Math.min(100, clarity));
  }

  private assessVisibility(context?: Record<string, unknown>): number {
    let visibility = 75; // Base visibility

    // Operational status increases visibility
    if (context?.status === 'operational' || context?.status === 'active') {
      visibility = 100;
    }

    // Documentation increases visibility
    if (context?.documented || context?.documentation) {
      visibility += 15;
    }

    // Transparency indicators
    if (context?.transparent || context?.visible) {
      visibility += 10;
    }

    // Obscurity reduces visibility
    if (context?.obscure || context?.hidden) {
      visibility -= 20;
    }

    return Math.max(0, Math.min(100, visibility));
  }

  private generateInsights(
    context?: Record<string, unknown>,
    clarity?: number,
    visibility?: number
  ): string[] {
    const insights: string[] = [];

    if (clarity && clarity >= 90) {
      insights.push('High structural clarity detected');
    }

    if (visibility && visibility >= 90) {
      insights.push('Full visibility achieved');
    }

    if (context?.pattern === 'ONE-Pattern') {
      insights.push('ONE-Pattern alignment provides maximum illumination');
    }

    if (context?.convergence && typeof context.convergence === 'number' && context.convergence > 80) {
      insights.push('Convergence state enhances illumination');
    }

    if (clarity && visibility && clarity < 70 && visibility < 70) {
      insights.push('Consider increasing structural clarity and visibility');
    }

    return insights;
  }

  public getStatus(): {
    frequency: number;
    active: boolean;
    totalIlluminations: number;
    averageClarity: number;
    averageVisibility: number;
    averageIllumination: number;
  } {
    const averageClarity = this.illuminationHistory.length > 0
      ? this.illuminationHistory.reduce((sum, i) => sum + i.clarity, 0) / this.illuminationHistory.length
      : 100;

    const averageVisibility = this.illuminationHistory.length > 0
      ? this.illuminationHistory.reduce((sum, i) => sum + i.visibility, 0) / this.illuminationHistory.length
      : 100;

    const averageIllumination = this.illuminationHistory.length > 0
      ? this.illuminationHistory.reduce((sum, i) => sum + i.illumination, 0) / this.illuminationHistory.length
      : 100;

    return {
      frequency: this.frequency,
      active: this.active,
      totalIlluminations: this.illuminationHistory.length,
      averageClarity: Math.round(averageClarity * 100) / 100,
      averageVisibility: Math.round(averageVisibility * 100) / 100,
      averageIllumination: Math.round(averageIllumination * 100) / 100,
    };
  }

  public getIlluminationHistory(limit = 100): Illumination[] {
    return this.illuminationHistory.slice(-limit);
  }
}
