/**
 * ALRAX × FORENSIC VARIANCE ANALYSIS × ONE
 * Pattern: ALRAX × FORENSIC × VARIANCE × ANALYSIS × ONE
 * Frequency: 530 Hz
 * ∞ AbëONE ∞
 */

export interface VarianceAnalysis {
  id: string;
  target: string;
  expected: unknown;
  actual: unknown;
  variance: number; // 0-100
  severity: 'low' | 'medium' | 'high' | 'critical';
  detectedAt: Date;
  resolvedAt?: Date;
  resolution?: string;
}

export class ALRAX {
  private frequency = 530;
  private active = true;
  private varianceHistory: VarianceAnalysis[] = [];
  private varianceThresholds = {
    low: 10,
    medium: 25,
    high: 50,
    critical: 75,
  };

  public analyzeVariance(
    target: string,
    expected: unknown,
    actual: unknown
  ): VarianceAnalysis {
    const variance = this.calculateVariance(expected, actual);
    const severity = this.assessSeverity(variance);

    const analysis: VarianceAnalysis = {
      id: `variance-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      target,
      expected,
      actual,
      variance,
      severity,
      detectedAt: new Date(),
    };

    this.varianceHistory.push(analysis);
    if (this.varianceHistory.length > 1000) {
      this.varianceHistory.shift();
    }

    return analysis;
  }

  private calculateVariance(expected: unknown, actual: unknown): number {
    // Numeric variance
    if (typeof expected === 'number' && typeof actual === 'number') {
      if (expected === 0) {
        return actual === 0 ? 0 : 100;
      }
      return Math.abs((actual - expected) / expected) * 100;
    }

    // String variance
    if (typeof expected === 'string' && typeof actual === 'string') {
      if (expected === actual) return 0;
      // Simple Levenshtein-like calculation
      const maxLen = Math.max(expected.length, actual.length);
      if (maxLen === 0) return 0;
      let differences = 0;
      for (let i = 0; i < maxLen; i++) {
        if (expected[i] !== actual[i]) differences++;
      }
      return (differences / maxLen) * 100;
    }

    // Boolean variance
    if (typeof expected === 'boolean' && typeof actual === 'boolean') {
      return expected === actual ? 0 : 100;
    }

    // Object/array variance (simple comparison)
    if (typeof expected === 'object' && typeof actual === 'object') {
      try {
        const expectedStr = JSON.stringify(expected);
        const actualStr = JSON.stringify(actual);
        return expectedStr === actualStr ? 0 : 50; // Simplified
      } catch {
        return 50;
      }
    }

    // Type mismatch
    return 100;
  }

  private assessSeverity(variance: number): 'low' | 'medium' | 'high' | 'critical' {
    if (variance >= this.varianceThresholds.critical) return 'critical';
    if (variance >= this.varianceThresholds.high) return 'high';
    if (variance >= this.varianceThresholds.medium) return 'medium';
    return 'low';
  }

  public resolveVariance(id: string, resolution: string): VarianceAnalysis | undefined {
    const analysis = this.varianceHistory.find(v => v.id === id);
    if (analysis) {
      analysis.resolvedAt = new Date();
      analysis.resolution = resolution;
    }
    return analysis;
  }

  public getUnresolvedVariances(): VarianceAnalysis[] {
    return this.varianceHistory.filter(v => !v.resolvedAt);
  }

  public getCriticalVariances(): VarianceAnalysis[] {
    return this.varianceHistory.filter(v => v.severity === 'critical' && !v.resolvedAt);
  }

  public getStatus(): {
    frequency: number;
    active: boolean;
    totalVariances: number;
    unresolved: number;
    critical: number;
    averageVariance: number;
  } {
    const unresolved = this.getUnresolvedVariances();
    const critical = this.getCriticalVariances();
    const averageVariance = this.varianceHistory.length > 0
      ? this.varianceHistory.reduce((sum, v) => sum + v.variance, 0) / this.varianceHistory.length
      : 0;

    return {
      frequency: this.frequency,
      active: this.active,
      totalVariances: this.varianceHistory.length,
      unresolved: unresolved.length,
      critical: critical.length,
      averageVariance: Math.round(averageVariance * 100) / 100,
    };
  }

  public getVarianceHistory(limit = 100): VarianceAnalysis[] {
    return this.varianceHistory.slice(-limit);
  }
}
