import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { WorkoutPlan, WorkoutLog } from '../models/workout.model';

const PLANS_KEY = 'workout_plans';
const LOGS_KEY = 'workout_logs';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private storageReady: Promise<void>;

  constructor() {
    const storage = new Storage();
    this.storageReady = storage.create().then(s => {
      (this as any)._storage = s;
    });
  }

  private async getStorage() {
    await this.storageReady;
    return (this as any)._storage as Storage;
  }

  async getPlans(): Promise<WorkoutPlan[]> {
    const s = await this.getStorage();
    const plans = await s.get(PLANS_KEY);
    return plans ?? [];
  }

  async savePlan(plan: WorkoutPlan): Promise<void> {
    const s = await this.getStorage();
    const plans = await this.getPlans();
    const index = plans.findIndex((p: WorkoutPlan) => p.id === plan.id);
    if (index >= 0) {
      plans[index] = plan;
    } else {
      plans.push(plan);
    }
    await s.set(PLANS_KEY, plans);
  }

  async deletePlan(planId: string): Promise<void> {
    const s = await this.getStorage();
    const plans = await this.getPlans();
    const filtered = plans.filter((p: WorkoutPlan) => p.id !== planId);
    await s.set(PLANS_KEY, filtered);
  }

  async getLogs(): Promise<WorkoutLog[]> {
    const s = await this.getStorage();
    const logs = await s.get(LOGS_KEY);
    return logs ?? [];
  }

  async saveLog(log: WorkoutLog): Promise<void> {
    const s = await this.getStorage();
    const logs = await this.getLogs();
    logs.unshift(log);
    await s.set(LOGS_KEY, logs);
  }

  async clearLogs(): Promise<void> {
    const s = await this.getStorage();
    await s.set(LOGS_KEY, []);
  }
}