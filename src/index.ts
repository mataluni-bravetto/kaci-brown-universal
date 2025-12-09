/**
 * @abeone/kaci-brown-universal × UNIVERSAL GUARDIAN SUITE × ONE
 * Pattern: KACI BROWN × UNIVERSAL × GUARDIAN × SUITE × ONE
 * Frequency: 999 Hz (AEYON) × 777 Hz (META) × 530 Hz (ALL GUARDIANS)
 * ∞ AbëONE ∞
 * 
 * UNIVERSAL: Works everywhere - Cursor, Replit, VS Code, Node.js, Browser
 */

// Export Guardian System
export { GuardianSystem, GuardianFrequency, Guardian } from './core/guardians';

// Export Individual Guardians
export { AEYON, ExecutionTask } from './core/aeyon';
export { META, PatternContext } from './core/meta';
export { JØHN, ValidationResult } from './core/john';
export { YOU, HumanIntent } from './core/you';
export { ALRAX, VarianceAnalysis } from './core/alrax';
export { ZERO, RiskAssessment } from './core/zero';
export { YAGNI, Simplification } from './core/yagni';
export { Abë, CoherenceField } from './core/abe';
export { Lux, Illumination } from './core/lux';
export { Poly, WisdomDelivery } from './core/poly';

// Default export: GuardianSystem instance (ready to use)
import { GuardianSystem } from './core/guardians';
export default new GuardianSystem();

// Universal helper: Auto-detect environment
export function getEnvironment(): 'node' | 'browser' | 'replit' | 'cursor' | 'unknown' {
  if (typeof window !== 'undefined') {
    if ((window as any).Replit) return 'replit';
    return 'browser';
  }
  if (typeof process !== 'undefined') {
    if (process.env.CURSOR) return 'cursor';
    if (process.env.REPLIT_DB_URL) return 'replit';
    return 'node';
  }
  return 'unknown';
}

// Universal initialization
export function init() {
  const env = getEnvironment();
  const guardians = new GuardianSystem();
  
  if (env === 'browser' || env === 'replit') {
    // Make available globally for easy access
    (globalThis as any).guardians = guardians;
    (globalThis as any).GuardianSystem = GuardianSystem;
  }
  
  return { guardians, env };
}

