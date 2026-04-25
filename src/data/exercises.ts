export interface Exercise {
  id: string;
  name: string;
  category: 'Strength' | 'Cardio' | 'Yoga' | 'HIIT';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationOrReps: string;
  caloriesPerMinute: number;
  targetMuscles: string[];
  instructions: string[];
  formTips: string[];
}

export const EXERCISES: Exercise[] = [
  // Strength
  {
    id: 'push-ups',
    name: 'Push-ups',
    category: 'Strength',
    difficulty: 'Beginner',
    durationOrReps: '15 Reps',
    caloriesPerMinute: 8,
    targetMuscles: ['Chest', 'Triceps', 'Shoulders'],
    instructions: ['Start in a plank position', 'Lower your body until chest nearly touches floor', 'Push back up'],
    formTips: ['Keep your back flat', 'Don\'t let hips sag']
  },
  {
    id: 'squats',
    name: 'Squats',
    category: 'Strength',
    difficulty: 'Beginner',
    durationOrReps: '20 Reps',
    caloriesPerMinute: 10,
    targetMuscles: ['Quads', 'Glutes', 'Hamstrings'],
    instructions: ['Stand with feet shoulder-width apart', 'Lower hips as if sitting in a chair', 'Return to standing'],
    formTips: ['Keep weight in heels', 'Chest up']
  },
  {
    id: 'lunges',
    name: 'Lunges',
    category: 'Strength',
    difficulty: 'Beginner',
    durationOrReps: '12 Reps/Leg',
    caloriesPerMinute: 9,
    targetMuscles: ['Quads', 'Glutes'],
    instructions: ['Step forward with one leg', 'Lower hips until both knees are bent at 90 degrees', 'Push back to start'],
    formTips: ['Keep front knee over ankle']
  },
  {
    id: 'plank',
    name: 'Plank',
    category: 'Strength',
    difficulty: 'Beginner',
    durationOrReps: '60 Sec',
    caloriesPerMinute: 4,
    targetMuscles: ['Core', 'Shoulders'],
    instructions: ['Hold a push-up position on forearms', 'Maintain a straight line from head to heels'],
    formTips: ['Engage your core', 'Don\'t hold your breath']
  },
  {
    id: 'deadlift',
    name: 'Deadlift',
    category: 'Strength',
    difficulty: 'Intermediate',
    durationOrReps: '10 Reps',
    caloriesPerMinute: 12,
    targetMuscles: ['Back', 'Legs', 'Core'],
    instructions: ['Hinge at hips to grab bar', 'Keep back flat as you stand up'],
    formTips: ['Drive through your legs', 'Keep bar close to body']
  },
  {
    id: 'bench-press',
    name: 'Bench Press',
    category: 'Strength',
    difficulty: 'Intermediate',
    durationOrReps: '10 Reps',
    caloriesPerMinute: 9,
    targetMuscles: ['Chest', 'Triceps'],
    instructions: ['Lie on bench', 'Lower bar to chest', 'Push bar back up'],
    formTips: ['Feet flat on floor', 'Grip wider than shoulders']
  },
  {
    id: 'pull-ups',
    name: 'Pull-ups',
    category: 'Strength',
    difficulty: 'Advanced',
    durationOrReps: '8 Reps',
    caloriesPerMinute: 11,
    targetMuscles: ['Back', 'Biceps'],
    instructions: ['Hang from bar', 'Pull body up until chin is over bar', 'Lower slowly'],
    formTips: ['Minimal swinging', 'Full range of motion']
  },
  {
    id: 'dips',
    name: 'Dips',
    category: 'Strength',
    difficulty: 'Intermediate',
    durationOrReps: '12 Reps',
    caloriesPerMinute: 8,
    targetMuscles: ['Triceps', 'Chest'],
    instructions: ['Hold yourself on bars', 'Lower body by bending elbows', 'Push back up'],
    formTips: ['Lean forward for chest focus']
  },

  // Cardio
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    category: 'Cardio',
    difficulty: 'Beginner',
    durationOrReps: '60 Sec',
    caloriesPerMinute: 10,
    targetMuscles: ['Full Body'],
    instructions: ['Jump legs out while raising arms', 'Jump back to start'],
    formTips: ['Stay light on toes']
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    category: 'Cardio',
    difficulty: 'Intermediate',
    durationOrReps: '45 Sec',
    caloriesPerMinute: 12,
    targetMuscles: ['Core', 'Cardio'],
    instructions: ['Push-up position', 'Drive knees toward chest alternately'],
    formTips: ['Maintain plank form']
  },
  {
    id: 'high-knees',
    name: 'High Knees',
    category: 'Cardio',
    difficulty: 'Beginner',
    durationOrReps: '60 Sec',
    caloriesPerMinute: 11,
    targetMuscles: ['Legs', 'Cardio'],
    instructions: ['Run in place', 'Bring knees as high as possible'],
    formTips: ['Pump your arms']
  },
  {
    id: 'burpees',
    name: 'Burpees',
    category: 'Cardio',
    difficulty: 'Advanced',
    durationOrReps: '15 Reps',
    caloriesPerMinute: 15,
    targetMuscles: ['Full Body'],
    instructions: ['Squat down', 'Jump feet back to plank', 'Do a push-up', 'Jump feet forward', 'Explosive jump up'],
    formTips: ['Move fluidly']
  },
  {
    id: 'running',
    name: 'Running',
    category: 'Cardio',
    difficulty: 'Intermediate',
    durationOrReps: '10 Min',
    caloriesPerMinute: 14,
    targetMuscles: ['Legs', 'Heart'],
    instructions: ['Run at steady pace'],
    formTips: ['Breathe rhythmically']
  },
  {
    id: 'skipping-rope',
    name: 'Skipping Rope',
    category: 'Cardio',
    difficulty: 'Intermediate',
    durationOrReps: '5 Min',
    caloriesPerMinute: 13,
    targetMuscles: ['Calves', 'Cardio'],
    instructions: ['Jump over rope as it swings'],
    formTips: ['Wrist movement is key']
  },

  // HIIT
  {
    id: 'box-jumps',
    name: 'Box Jumps',
    category: 'HIIT',
    difficulty: 'Advanced',
    durationOrReps: '12 Reps',
    caloriesPerMinute: 14,
    targetMuscles: ['Legs', 'Explosiveness'],
    instructions: ['Jump onto platform', 'Step back down'],
    formTips: ['Land softly']
  },
  {
    id: 'kettlebell-swings',
    name: 'Kettlebell Swings',
    category: 'HIIT',
    difficulty: 'Intermediate',
    durationOrReps: '20 Reps',
    caloriesPerMinute: 13,
    targetMuscles: ['Glutes', 'Back'],
    instructions: ['Hinge at hips', 'Swing bell to eye level'],
    formTips: ['Power from hips, not arms']
  },
  {
    id: 'battle-ropes',
    name: 'Battle Ropes',
    category: 'HIIT',
    difficulty: 'Intermediate',
    durationOrReps: '30 Sec',
    caloriesPerMinute: 12,
    targetMuscles: ['Arms', 'Shoulders', 'Core'],
    instructions: ['Wave ropes up and down'],
    formTips: ['Athletic stance']
  },
  {
    id: 'thrusters',
    name: 'Thrusters',
    category: 'HIIT',
    difficulty: 'Advanced',
    durationOrReps: '15 Reps',
    caloriesPerMinute: 16,
    targetMuscles: ['Full Body'],
    instructions: ['Squat with weights', 'Press overhead as you stand'],
    formTips: ['One continuous motion']
  },
  {
    id: 'sprints',
    name: 'Sprints',
    category: 'HIIT',
    difficulty: 'Advanced',
    durationOrReps: '30 Sec',
    caloriesPerMinute: 18,
    targetMuscles: ['Legs', 'Cardio'],
    instructions: ['Run at 100% effort'],
    formTips: ['Drive knees up']
  },

  // Yoga
  {
    id: 'surya-namaskar',
    name: 'Surya Namaskar',
    category: 'Yoga',
    difficulty: 'Intermediate',
    durationOrReps: '5 Rounds',
    caloriesPerMinute: 6,
    targetMuscles: ['Full Body'],
    instructions: ['Sequence of 12 powerful yoga poses'],
    formTips: ['Sync with breath']
  },
  {
    id: 'downward-dog',
    name: 'Downward Dog',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '60 Sec',
    caloriesPerMinute: 3,
    targetMuscles: ['Hamstrings', 'Shoulders'],
    instructions: ['V-shape with body, hands/feet on floor'],
    formTips: ['Push through palms']
  },
  {
    id: 'warrior-pose',
    name: 'Warrior Pose',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '45 Sec',
    caloriesPerMinute: 4,
    targetMuscles: ['Legs', 'Balance'],
    instructions: ['Lunge forward, back foot 45 deg, arms up'],
    formTips: ['Keep core engaged']
  },
  {
    id: 'cobra-pose',
    name: 'Cobra Pose',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '30 Sec',
    caloriesPerMinute: 3,
    targetMuscles: ['Back', 'Chest'],
    instructions: ['Lie on belly, lift chest using back muscles'],
    formTips: ['Shoulders away from ears']
  },
  {
    id: 'tree-pose',
    name: 'Tree Pose',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '30 Sec/Leg',
    caloriesPerMinute: 2,
    targetMuscles: ['Balance', 'Core'],
    instructions: ['Balance on one leg, other foot on inner thigh'],
    formTips: ['Focus on a still point']
  },
  {
    id: 'childs-pose',
    name: 'Child\'s Pose',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '60 Sec',
    caloriesPerMinute: 1,
    targetMuscles: ['Back Relaxation'],
    instructions: ['Kneel, sit on heels, fold forward'],
    formTips: ['Breathe deep']
  },
  {
    id: 'pigeon-pose',
    name: 'Pigeon Pose',
    category: 'Yoga',
    difficulty: 'Intermediate',
    durationOrReps: '45 Sec/Leg',
    caloriesPerMinute: 3,
    targetMuscles: ['Hips'],
    instructions: ['One knee forward, other leg straight back'],
    formTips: ['Keep hips square']
  },
  {
    id: 'cat-cow',
    name: 'Cat-Cow',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '60 Sec',
    caloriesPerMinute: 3,
    targetMuscles: ['Spine'],
    instructions: ['Alternate arching and rounding back on 4s'],
    formTips: ['Follow movement with breath']
  },
  {
    id: 'boat-pose',
    name: 'Boat Pose',
    category: 'Yoga',
    difficulty: 'Intermediate',
    durationOrReps: '30 Sec',
    caloriesPerMinute: 5,
    targetMuscles: ['Core'],
    instructions: ['Sit, lift legs and lean back into V-shape'],
    formTips: ['Keep spine straight']
  },
  {
    id: 'triangle-pose',
    name: 'Triangle Pose',
    category: 'Yoga',
    difficulty: 'Beginner',
    durationOrReps: '45 Sec/Side',
    caloriesPerMinute: 4,
    targetMuscles: ['Obliques', 'Hips'],
    instructions: ['Legs wide, lean to one side reaching for foot'],
    formTips: ['Open chest to side']
  }
];
