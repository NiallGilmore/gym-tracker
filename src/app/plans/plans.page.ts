import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { addOutline, trashOutline, checkmarkOutline, fitnessOutline, chevronForwardOutline, arrowBackOutline, playOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../services/storage.service';
import { WorkoutPlan, Exercise } from '../models/workout.model';
import { ExerciseService } from '../services/exercise.service';
import { ExerciseTemplate } from '../models/workout.model';

@Component({
  selector: 'app-plans',
  templateUrl: './plans.page.html',
  styleUrls: ['./plans.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PlansPage implements OnInit {

  plans: WorkoutPlan[] = [];
  exerciseTemplates: ExerciseTemplate[] = [];
  showCreateForm = false;
  newPlanName = '';
  newPlanDescription = '';
  selectedPlan: WorkoutPlan | null = null;
  newExerciseName = '';
  newExerciseSets = 3;
  newExerciseReps = 10;
  newExerciseWeight = 0;
  newExerciseNotes = '';

  constructor(
    private storageService: StorageService,
    private exerciseService: ExerciseService,
    private alertController: AlertController,
    private toastController: ToastController,
    private router: Router
  ) {
    addIcons({ addOutline, trashOutline, checkmarkOutline, fitnessOutline, chevronForwardOutline, arrowBackOutline, playOutline });
  }

  ngOnInit() {
    this.loadPlans();
    this.loadExerciseTemplates();
  }

  ionViewWillEnter() {
    this.loadPlans();
  }

  async loadPlans() {
    this.plans = await this.storageService.getPlans();
  }

  loadExerciseTemplates() {
    this.exerciseTemplates = this.exerciseService.getDefaultExercises();

    this.exerciseService.fetchExercises().subscribe(data => {
      if (data && data.length > 0) {
        const fromApi: ExerciseTemplate[] = data.slice(0, 30).map((ex: any) => ({
          name: ex.name,
          category: ex.category ?? 'Strength',
          muscleGroup: ex.primaryMuscles?.[0] ?? 'Unknown'
        }));
        this.exerciseTemplates = fromApi;
      }
    });
  }

  openCreateForm() {
    this.showCreateForm = true;
    this.newPlanName = '';
    this.newPlanDescription = '';
  }

  cancelCreate() {
    this.showCreateForm = false;
  }

  async createPlan() {
    if (!this.newPlanName.trim()) return;

    const newPlan: WorkoutPlan = {
      id: Date.now().toString(),
      name: this.newPlanName.trim(),
      description: this.newPlanDescription.trim(),
      exercises: [],
      createdAt: new Date().toISOString()
    };

    await this.storageService.savePlan(newPlan);
    await this.loadPlans();
    this.showCreateForm = false;
    this.selectedPlan = newPlan;
    this.showToast('Plan created!');
  }

  selectPlan(plan: WorkoutPlan) {
    this.selectedPlan = plan;
    this.clearExerciseForm();
  }

  backToList() {
    this.selectedPlan = null;
  }

  useTemplate(template: ExerciseTemplate) {
    this.newExerciseName = template.name;
  }

  clearExerciseForm() {
    this.newExerciseName = '';
    this.newExerciseSets = 3;
    this.newExerciseReps = 10;
    this.newExerciseWeight = 0;
    this.newExerciseNotes = '';
  }

  async addExercise() {
    if (!this.selectedPlan || !this.newExerciseName.trim()) return;

    const exercise: Exercise = {
      id: Date.now().toString(),
      name: this.newExerciseName.trim(),
      sets: this.newExerciseSets,
      reps: this.newExerciseReps,
      weightKg: this.newExerciseWeight,
      notes: this.newExerciseNotes.trim()
    };

    this.selectedPlan.exercises.push(exercise);
    await this.storageService.savePlan(this.selectedPlan);
    this.clearExerciseForm();
    this.showToast('Exercise added!');
  }

  async removeExercise(exerciseId: string) {
    if (!this.selectedPlan) return;

    this.selectedPlan.exercises = this.selectedPlan.exercises.filter(
      e => e.id !== exerciseId
    );
    await this.storageService.savePlan(this.selectedPlan);
  }

  async confirmDeletePlan(plan: WorkoutPlan) {
    const alert = await this.alertController.create({
      header: 'Delete Plan',
      message: `Are you sure you want to delete "${plan.name}"?`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: async () => {
            await this.storageService.deletePlan(plan.id);
            await this.loadPlans();
            if (this.selectedPlan?.id === plan.id) {
              this.selectedPlan = null;
            }
            this.showToast('Plan deleted');
          }
        }
      ]
    });
    await alert.present();
  }

  startWorkout(plan: WorkoutPlan) {
    this.router.navigate(['/workout', plan.id]);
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