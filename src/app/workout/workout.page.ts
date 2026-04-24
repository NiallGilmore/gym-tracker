import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule, ToastController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../services/storage.service';
import { WorkoutPlan, Exercise, WorkoutLog } from '../models/workout.model';

@Component({
  selector: 'app-workout',
  templateUrl: './workout.page.html',
  styleUrls: ['./workout.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class WorkoutPage implements OnInit {

  plan: WorkoutPlan | null = null;
  sessionExercises: Exercise[] = [];
  currentSetMap: { [exerciseId: string]: number } = {};
  completedSetsMap: { [exerciseId: string]: number[] } = {};
  isFinished = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private storageService: StorageService,
    private toastController: ToastController,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    const planId = this.route.snapshot.paramMap.get('id');
    const plans = await this.storageService.getPlans();
    this.plan = plans.find((p: WorkoutPlan) => p.id === planId) ?? null;

    if (this.plan) {
      this.sessionExercises = this.plan.exercises.map(ex => ({ ...ex }));
      this.sessionExercises.forEach(ex => {
        this.currentSetMap[ex.id] = 1;
        this.completedSetsMap[ex.id] = [];
      });
    }
  }

  getSetArray(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i);
  }

  getCompletedCount(): number {
    return this.sessionExercises.filter(
      ex => this.getSetsCompleted(ex.id) >= ex.sets
    ).length;
  }

  getProgressValue(): number {
    if (this.sessionExercises.length === 0) return 0;
    return this.getCompletedCount() / this.sessionExercises.length;
  }

  completeSet(exercise: Exercise) {
    const current = this.currentSetMap[exercise.id];
    this.completedSetsMap[exercise.id].push(current);
    if (current < exercise.sets) {
      this.currentSetMap[exercise.id] = current + 1;
    }
    this.showToast(`Set ${current} done! 💪`);
  }

  getSetsCompleted(exerciseId: string): number {
    return this.completedSetsMap[exerciseId]?.length ?? 0;
  }

  async finishWorkout() {
    if (!this.plan) return;
    const log: WorkoutLog = {
      id: Date.now().toString(),
      planId: this.plan.id,
      planName: this.plan.name,
      completedAt: new Date().toISOString(),
      exercises: this.sessionExercises
    };
    await this.storageService.saveLog(log);
    this.isFinished = true;
    this.showToast('Workout saved! Great work! 🏆');
  }

  async confirmLeave() {
    const alert = await this.alertController.create({
      header: 'Leave Workout?',
      message: 'Your progress will not be saved.',
      buttons: [
        { text: 'Stay', role: 'cancel' },
        {
          text: 'Leave',
          role: 'destructive',
          handler: () => this.router.navigate(['/home'])
        }
      ]
    });
    await alert.present();
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 1500,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();
  }
}