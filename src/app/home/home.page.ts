import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { StorageService } from '../services/storage.service';
import { WorkoutPlan, WorkoutLog } from '../models/workout.model';
import { addIcons } from 'ionicons';
import { timeOutline, barbellOutline, fitnessOutline, playCircleOutline, checkmarkCircleOutline, listOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage implements OnInit {

  plans: WorkoutPlan[] = [];
  recentLogs: WorkoutLog[] = [];

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {
    addIcons({ timeOutline, barbellOutline, fitnessOutline, playCircleOutline, checkmarkCircleOutline, listOutline });
  }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  async loadData() {
    this.plans = await this.storageService.getPlans();
    const allLogs = await this.storageService.getLogs();
    this.recentLogs = allLogs.slice(0, 3);
  }

  goToPlans() {
    this.router.navigate(['/plans']);
  }

  goToHistory() {
    this.router.navigate(['/history']);
  }

  startWorkout(plan: WorkoutPlan) {
    this.router.navigate(['/workout', plan.id]);
  }
}