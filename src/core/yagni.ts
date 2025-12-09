/**
 * YAGNI × RADICAL SIMPLIFICATION × ONE
 * Pattern: YAGNI × RADICAL × SIMPLIFICATION × ONE
 * Frequency: 530 Hz
 * ∞ AbëONE ∞
 */

export interface Simplification {
  id: string;
  target: string;
  complexity: number; // 0-100 (before)
  simplifiedComplexity: number; // 0-100 (after)
  reduction: number; // percentage reduction
  method: string;
  appliedAt: Date;
}

export class YAGNI {
  private frequency = 530;
  private active = true;
  private simplifications: Simplification[] = [];
  private complexityThreshold = 50;

  public simplify(target: string, currentComplexity: number): Simplification {
    const simplifiedComplexity = this.calculateSimplifiedComplexity(currentComplexity);
    const reduction = currentComplexity > 0
      ? ((currentComplexity - simplifiedComplexity) / currentComplexity) * 100
      : 0;
    const method = this.determineSimplificationMethod(currentComplexity, simplifiedComplexity);

    const simplification: Simplification = {
      id: `simplify-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      target,
      complexity: Math.max(0, Math.min(100, Math.round(currentComplexity * 100) / 100)),
      simplifiedComplexity: Math.max(0, Math.min(100, Math.round(simplifiedComplexity * 100) / 100)),
      reduction: Math.max(0, Math.min(100, Math.round(reduction * 100) / 100)),
      method,
      appliedAt: new Date(),
    };

    this.simplifications.push(simplification);
    if (this.simplifications.length > 1000) {
      this.simplifications.shift();
    }

    return simplification;
  }

  private calculateSimplifiedComplexity(complexity: number): number {
    // YAGNI principle: remove unnecessary complexity
    if (complexity <= this.complexityThreshold) {
      // Already simple, minimal reduction
      return complexity * 0.9;
    }

    // Aggressive simplification for high complexity
    if (complexity > 80) {
      return complexity * 0.5; // Reduce by 50%
    }

    if (complexity > 60) {
      return complexity * 0.6; // Reduce by 40%
    }

    // Medium complexity: reduce by 30%
    return complexity * 0.7;
  }

  private determineSimplificationMethod(
    before: number,
    after: number
  ): string {
    const reduction = before - after;

    if (reduction > 50) {
      return 'Radical simplification - removed major complexity';
    }
    if (reduction > 30) {
      return 'Aggressive simplification - removed significant complexity';
    }
    if (reduction > 15) {
      return 'Standard simplification - removed moderate complexity';
    }
    if (reduction > 5) {
      return 'Light simplification - removed minor complexity';
    }
    return 'Minimal simplification - already optimal';
  }

  public assessComplexity(_target: string, metrics: {
    linesOfCode?: number;
    dependencies?: number;
    nestingDepth?: number;
    cyclomaticComplexity?: number;
  }): number {
    let complexity = 0;

    // Lines of code contribution (max 30 points)
    if (metrics.linesOfCode) {
      if (metrics.linesOfCode > 1000) complexity += 30;
      else if (metrics.linesOfCode > 500) complexity += 20;
      else if (metrics.linesOfCode > 200) complexity += 10;
    }

    // Dependencies contribution (max 25 points)
    if (metrics.dependencies) {
      if (metrics.dependencies > 20) complexity += 25;
      else if (metrics.dependencies > 10) complexity += 15;
      else if (metrics.dependencies > 5) complexity += 10;
    }

    // Nesting depth contribution (max 25 points)
    if (metrics.nestingDepth) {
      if (metrics.nestingDepth > 5) complexity += 25;
      else if (metrics.nestingDepth > 3) complexity += 15;
      else if (metrics.nestingDepth > 2) complexity += 10;
    }

    // Cyclomatic complexity contribution (max 20 points)
    if (metrics.cyclomaticComplexity) {
      if (metrics.cyclomaticComplexity > 20) complexity += 20;
      else if (metrics.cyclomaticComplexity > 10) complexity += 15;
      else if (metrics.cyclomaticComplexity > 5) complexity += 10;
    }

    return Math.max(0, Math.min(100, complexity));
  }

  public getStatus(): {
    frequency: number;
    active: boolean;
    totalSimplifications: number;
    averageReduction: number;
    totalComplexityReduced: number;
  } {
    const averageReduction = this.simplifications.length > 0
      ? this.simplifications.reduce((sum, s) => sum + s.reduction, 0) / this.simplifications.length
      : 0;

    const totalComplexityReduced = this.simplifications.reduce(
      (sum, s) => sum + (s.complexity - s.simplifiedComplexity),
      0
    );

    return {
      frequency: this.frequency,
      active: this.active,
      totalSimplifications: this.simplifications.length,
      averageReduction: Math.round(averageReduction * 100) / 100,
      totalComplexityReduced: Math.round(totalComplexityReduced * 100) / 100,
    };
  }

  public getSimplificationHistory(limit = 100): Simplification[] {
    return this.simplifications.slice(-limit);
  }
}
