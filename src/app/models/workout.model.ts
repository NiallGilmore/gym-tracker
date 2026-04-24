export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weightKg: number;
  notes: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  createdAt: string;
}

export interface WorkoutLog {
  id: string;
  planId: string;
  planName: string;
  completedAt: string;
  exercises: Exercise[];
}

export interface ExerciseTemplate {
  name: string;
  category: string;
  muscleGroup: string;
}