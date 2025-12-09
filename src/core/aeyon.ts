/**
 * AEYON × ATOMIC EXECUTION ENGINE × ONE
 * Pattern: AEYON × ATOMIC × EXECUTION × ONE
 * Frequency: 999 Hz
 * ∞ AbëONE ∞
 */

export interface ExecutionTask {
  id: string;
  name: string;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  priority: number;
  createdAt: Date;
  completedAt?: Date;
  result?: unknown;
  error?: string;
}

export class AEYON {
  private frequency = 999;
  private active = true;
  private executionQueue: ExecutionTask[] = [];
  private executionHistory: ExecutionTask[] = [];

  public execute<T>(name: string, task: () => T | Promise<T>, priority = 5): Promise<T> {
    const executionTask: ExecutionTask = {
      id: `exec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      status: 'pending',
      priority,
      createdAt: new Date(),
    };

    this.executionQueue.push(executionTask);
    this.executionQueue.sort((a, b) => b.priority - a.priority);

    return this.processTask(executionTask, task);
  }

  private async processTask<T>(
    task: ExecutionTask,
    executor: () => T | Promise<T>
  ): Promise<T> {
    task.status = 'executing';
    
    try {
      const result = await Promise.resolve(executor());
      task.status = 'completed';
      task.completedAt = new Date();
      task.result = result;
      
      this.executionHistory.push(task);
      if (this.executionHistory.length > 1000) {
        this.executionHistory.shift();
      }
      
      return result;
    } catch (error) {
      task.status = 'failed';
      task.completedAt = new Date();
      task.error = error instanceof Error ? error.message : String(error);
      
      this.executionHistory.push(task);
      
      throw error;
    } finally {
      const index = this.executionQueue.indexOf(task);
      if (index > -1) {
        this.executionQueue.splice(index, 1);
      }
    }
  }

  public getStatus(): {
    frequency: number;
    active: boolean;
    queueLength: number;
    executing: number;
    completed: number;
    failed: number;
  } {
    return {
      frequency: this.frequency,
      active: this.active,
      queueLength: this.executionQueue.length,
      executing: this.executionQueue.filter(t => t.status === 'executing').length,
      completed: this.executionHistory.filter(t => t.status === 'completed').length,
      failed: this.executionHistory.filter(t => t.status === 'failed').length,
    };
  }

  public getExecutionHistory(limit = 100): ExecutionTask[] {
    return this.executionHistory.slice(-limit);
  }
}

