import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { StorageService } from '../services/storage.service';
import { WorkoutLog } from '../models/workout.model';
import { addIcons } from 'ionicons';
import { timeOutline, barbellOutline, trashOutline, fitnessOutline, trendingUpOutline, chevronUpOutline, chevronDownOutline } from 'ionicons/icons';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HistoryPage implements OnInit {

  logs: WorkoutLog[] = [];
  expandedLogId: string | null = null;

  constructor(
    private storageService: StorageService,
    private alertController: AlertController
  ) {
    addIcons({ timeOutline, barbellOutline, trashOutline, fitnessOutline, trendingUpOutline, chevronUpOutline, chevronDownOutline });
  }

  ngOnInit() {
    this.loadLogs();
  }

  ionViewWillEnter() {
    this.loadLogs();
  }

  async loadLogs() {
    this.logs = await this.storageService.getLogs();
  }

  toggleExpand(logId: string) {
    this.expandedLogId = this.expandedLogId === logId ? null : logId;
  }

  async confirmClearHistory() {
    const alert = await this.alertController.create({
      header: 'Clear History',
      message: 'This will permanently delete all workout history.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Clear All',
          role: 'destructive',
          handler: async () => {
            await this.storageService.clearLogs();
            await this.loadLogs();
          }
        }
      ]
    });
    await alert.present();
  }

  getTotalVolume(log: WorkoutLog): number {
    return log.exercises.reduce(
      (total, ex) => total + (ex.sets * ex.reps * ex.weightKg),
      0
    );
  }
}