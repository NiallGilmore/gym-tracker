import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ExerciseTemplate } from '../models/workout.model';

const EXERCISES_URL = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json';

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {

  constructor(private http: HttpClient) {}

  fetchExercises(): Observable<any[]> {
    return this.http.get<any[]>(EXERCISES_URL).pipe(
      catchError(() => of([]))
    );
  }

  getDefaultExercises(): ExerciseTemplate[] {
    return [
      { name: 'Bench Press', category: 'Strength', muscleGroup: 'Chest' },
      { name: 'Squat', category: 'Strength', muscleGroup: 'Legs' },
      { name: 'Deadlift', category: 'Strength', muscleGroup: 'Back' },
      { name: 'Pull Up', category: 'Strength', muscleGroup: 'Back' },
      { name: 'Overhead Press', category: 'Strength', muscleGroup: 'Shoulders' },
      { name: 'Barbell Row', category: 'Strength', muscleGroup: 'Back' },
      { name: 'Bicep Curl', category: 'Strength', muscleGroup: 'Arms' },
      { name: 'Tricep Dip', category: 'Strength', muscleGroup: 'Arms' },
      { name: 'Leg Press', category: 'Strength', muscleGroup: 'Legs' },
      { name: 'Lat Pulldown', category: 'Strength', muscleGroup: 'Back' },
      { name: 'Cable Fly', category: 'Strength', muscleGroup: 'Chest' },
      { name: 'Romanian Deadlift', category: 'Strength', muscleGroup: 'Legs' },
      { name: 'Incline Bench Press', category: 'Strength', muscleGroup: 'Chest' },
      { name: 'Leg Curl', category: 'Strength', muscleGroup: 'Legs' },
      { name: 'Face Pull', category: 'Strength', muscleGroup: 'Shoulders' },
    ];
  }
}