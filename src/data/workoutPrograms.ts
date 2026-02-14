import type { WorkoutProgram } from '@/types';

export const workoutPrograms: WorkoutProgram[] = [
  {
    id: '1',
    name: "Dr. Mike's Favorite",
    goal: 'Hypertrophy',
    frequency: '6/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '12 WEEKS',
    focus: 'Whole Body Hypertrophy',
    description: 'A comprehensive hypertrophy program designed by Dr. Mike Israetel, focusing on maximum muscle growth through evidence-based training principles.',
    weeklyPlan: [
      {
        day: 'Måndag',
        muscleGroups: ['Chest', 'Triceps', 'Shoulders', 'Biceps', 'Calves'],
        focus: 'Bröst, Triceps, Axlar, Biceps, Vader',
        exercises: [
          { id: 'm1e1', name: 'Bench Press', sets: '3-4', reps: '8-12', rest: '60-90 sek', tags: ['Chest', 'Compound'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'm1e2', name: 'Incline Dumbbell Press', sets: '3-4', reps: '8-12', rest: '60-90 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'm1e3', name: 'Tricep Pushdowns', sets: '3-4', reps: '10-15', rest: '45-60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' },
          { id: 'm1e4', name: 'Standing Calf Raises', sets: '3-4', reps: '15-20', rest: '30-45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' },
          { id: 'm1e5', name: 'Dumbbell Shoulder Press', sets: '3-4', reps: '8-12', rest: '60-90 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=qEwK6vCS4VQ' },
          { id: 'm1e6', name: 'Barbell Curls', sets: '3-4', reps: '10-15', rest: '45-60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' }
        ]
      },
      {
        day: 'Tisdag',
        muscleGroups: ['Hamstrings', 'Quads'],
        focus: 'Ben (bak & fram)',
        exercises: [
          { id: 't1e1', name: 'Romanian Deadlift', sets: '3-4', reps: '8-12', rest: '2 min', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 't1e2', name: 'Leg Press', sets: '3-4', reps: '8-12', rest: '90 sek', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 't1e3', name: 'Leg Curls', sets: '3-4', reps: '10-12', rest: '60 sek', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 't1e4', name: 'Leg Extensions', sets: '3-4', reps: '12-15', rest: '60 sek', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Back', 'Biceps', 'Forearms'],
        focus: 'Rygg, Biceps, Underarmar',
        exercises: [
          { id: 'o1e1', name: 'Lat Pulldowns', sets: '3-4', reps: '8-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 'o1e2', name: 'Barbell Rows', sets: '3-4', reps: '8-12', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 'o1e3', name: 'Cable Rows', sets: '3-4', reps: '8-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'o1e4', name: 'Incline Dumbbell Curls', sets: '3-4', reps: '10-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'o1e5', name: 'Wrist Curls', sets: '3-4', reps: '15-20', rest: '45 sek', tags: ['Forearms'], videoUrl: 'https://www.youtube.com/watch?v=qMtyhDDJ3FE' }
        ]
      },
      {
        day: 'Torsdag',
        muscleGroups: ['Triceps', 'Chest', 'Calves', 'Shoulders', 'Biceps'],
        focus: 'Tryckmuskler + lite armar',
        exercises: [
          { id: 'to1e1', name: 'Close-Grip Bench Press', sets: '3-4', reps: '10-15', rest: '2 min', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' },
          { id: 'to1e2', name: 'Skull Crushers', sets: '3-4', reps: '10-15', rest: '90 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' },
          { id: 'to1e3', name: 'Cable Flyes', sets: '3-4', reps: '8-12', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' },
          { id: 'to1e4', name: 'Chest Press Machine', sets: '3-4', reps: '8-12', rest: '90 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'to1e5', name: 'Seated Calf Raises', sets: '3-4', reps: '15-20', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' },
          { id: 'to1e6', name: 'Lateral Raises', sets: '3-4', reps: '8-12', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'to1e7', name: 'Hammer Curls', sets: '3-4', reps: '10-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' }
        ]
      },
      {
        day: 'Fredag',
        muscleGroups: ['Hamstrings', 'Quads', 'Glutes'],
        focus: 'Ben & säte',
        exercises: [
          { id: 'f1e1', name: 'Sumo Deadlift', sets: '3-4', reps: '8-12', rest: '2-3 min', tags: ['Hamstrings', 'Glutes'], videoUrl: 'https://www.youtube.com/watch?v=9xGJgK3WYMk' },
          { id: 'f1e2', name: 'Hack Squat', sets: '3-4', reps: '8-12', rest: '2 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=0tn5K9NlC8I' },
          { id: 'f1e3', name: 'Hip Thrusts', sets: '3-4', reps: '12-15', rest: '90 sek', tags: ['Glutes'], videoUrl: 'https://www.youtube.com/watch?v=LM8XHLYJoYs' }
        ]
      },
      {
        day: 'Lördag',
        muscleGroups: ['Back', 'Shoulders', 'Biceps', 'Forearms'],
        focus: 'Rygg, Axlar, Armar, Underarmar',
        exercises: [
          { id: 'l1e1', name: 'Pull-ups', sets: '3-4', reps: '6-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'l1e2', name: 'T-Bar Rows', sets: '3-4', reps: '8-12', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=j3Igk5nyZE4' },
          { id: 'l1e3', name: 'Arnold Press', sets: '3-4', reps: '8-12', rest: '90 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'l1e4', name: 'Preacher Curls', sets: '3-4', reps: '10-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=Gydpc2Z9fng' },
          { id: 'l1e5', name: 'Reverse Wrist Curls', sets: '3-4', reps: '15-20', rest: '45 sek', tags: ['Forearms'], videoUrl: 'https://www.youtube.com/watch?v=K7nZeGxb23w' }
        ]
      },
      {
        day: 'Söndag',
        muscleGroups: ['Rest'],
        focus: 'Vila / Aktiv återhämtning',
        exercises: [
          { id: 's1e1', name: 'Vila / Aktiv återhämtning', sets: '-', reps: '-', tags: ['Rest'] }
        ]
      }
    ],
    benefits: [
      'Maximizes muscle hypertrophy through scientific training principles',
      'Balanced approach targeting all major muscle groups',
      'Progressive overload built into the program structure',
      'Suitable for intermediate to advanced trainees',
      'Evidence-based exercise selection and volume recommendations'
    ]
  },
  {
    id: '2',
    name: "Jared Feather's Favorite",
    goal: 'Hypertrophy',
    frequency: '6/WEEK',
    difficulty: 'ADVANCED',
    duration: '16 WEEKS',
    focus: 'Whole Body Mass Building',
    description: 'An advanced hypertrophy program focused on maximum muscle mass development with high volume training.',
    weeklyPlan: [
      {
        day: 'Måndag',
        muscleGroups: ['Chest', 'Shoulders'],
        focus: 'Upper Body Push Volume',
        exercises: [
          { id: 'm2e1', name: 'Bench Press', sets: '4', reps: '5-7', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'm2e2', name: 'Incline Dumbbell Press', sets: '3', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'm2e3', name: 'Shoulder Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'm2e4', name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' }
        ]
      },
      {
        day: 'Tisdag',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Pull Volume Training',
        exercises: [
          { id: 't2e1', name: 'Weighted Pull-ups', sets: '3', reps: '6-8', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 't2e2', name: 'Barbell Rows', sets: '3', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 't2e3', name: 'Cable Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' },
          { id: 't2e4', name: 'Preacher Curls', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=Gydpc2Z9fng' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes'],
        focus: 'Leg Development',
        exercises: [
          { id: 'o2e1', name: 'Back Squats', sets: '3', reps: '6-8', rest: '3 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'o2e2', name: 'Romanian Deadlifts', sets: '4', reps: '8-10', rest: '2 min', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'o2e3', name: 'Leg Press', sets: '2', reps: '12-15', rest: '2 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'o2e4', name: 'Leg Curls', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' }
        ]
      },
      {
        day: 'Torsdag',
        muscleGroups: ['Triceps', 'Biceps'],
        focus: 'Arm Specialization',
        exercises: [
          { id: 'to2e1', name: 'Close-Grip Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' },
          { id: 'to2e2', name: 'Barbell Curls', sets: '4', reps: '8-10', rest: '90 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'to2e3', name: 'Tricep Dips', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=2z8J1crjkD8' },
          { id: 'to2e4', name: 'Hammer Curls', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' }
        ]
      },
      {
        day: 'Fredag',
        muscleGroups: ['Chest', 'Back'],
        focus: 'Upper Body Density',
        exercises: [
          { id: 'f2e1', name: 'Dumbbell Bench Press', sets: '4', reps: '10-12', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'f2e2', name: 'Cable Rows', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'f2e3', name: 'Pec Deck', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=JoCRRZ3zRtI' },
          { id: 'f2e4', name: 'Lat Pulldowns', sets: '2', reps: '12-15', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' }
        ]
      },
      {
        day: 'Lördag',
        muscleGroups: ['Shoulders', 'Calves', 'Quads'],
        focus: 'Weak Point Training',
        exercises: [
          { id: 'l2e1', name: 'Front Squats', sets: '3', reps: '10-12', rest: '2-3 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=v-mQm_droHg' },
          { id: 'l2e2', name: 'Arnold Press', sets: '2', reps: '10-12', rest: '90 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'l2e3', name: 'Lateral Raises', sets: '2', reps: '15-20', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'l2e4', name: 'Calf Raises', sets: '8', reps: '20-25', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      }
    ],
    benefits: [
      'Advanced high-volume training for experienced lifters',
      'Focuses on weak point development',
      'Maximum muscle mass building potential',
      'Periodized approach to prevent plateaus'
    ]
  },
  {
    id: '3',
    name: "Thor Workout",
    goal: 'Strength',
    frequency: '5/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '8 WEEKS',
    focus: 'Upper Body Power',
    description: 'A powerful upper body focused program inspired by Norse mythology, designed to build impressive strength and size.',
    weeklyPlan: [
      {
        day: 'Måndag',
        muscleGroups: ['Chest', 'Triceps'],
        focus: 'Power Upper Push',
        exercises: [
          { id: 'm3e1', name: 'Barbell Bench Press', sets: '4', reps: '3-5', rest: '3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'm3e2', name: 'Weighted Dips', sets: '3', reps: '6-8', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=2z8J1crjkD8' },
          { id: 'm3e3', name: 'Close-Grip Bench Press', sets: '4', reps: '6-8', rest: '2 min', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' }
        ]
      },
      {
        day: 'Tisdag',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Power Upper Pull',
        exercises: [
          { id: 't3e1', name: 'Deadlift', sets: '3', reps: '3-5', rest: '3-4 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 't3e2', name: 'Weighted Pull-ups', sets: '3', reps: '5-7', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 't3e3', name: 'Barbell Rows', sets: '3', reps: '6-8', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Shoulders'],
        focus: 'Shoulder Power',
        exercises: [
          { id: 'o3e1', name: 'Overhead Press', sets: '4', reps: '3-5', rest: '3 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'o3e2', name: 'Push Press', sets: '4', reps: '5-6', rest: '2-3 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3IgB7r-2Z0A' },
          { id: 'o3e3', name: 'Lateral Raises', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' }
        ]
      },
      {
        day: 'Torsdag',
        muscleGroups: ['Triceps', 'Biceps'],
        focus: 'Arm Strength',
        exercises: [
          { id: 'to3e1', name: 'Barbell Curls', sets: '4', reps: '6-8', rest: '90 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'to3e2', name: 'Skull Crushers', sets: '4', reps: '6-8', rest: '90 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' },
          { id: 'to3e3', name: 'Hammer Curls', sets: '4', reps: '8-10', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' }
        ]
      },
      {
        day: 'Fredag',
        muscleGroups: ['Chest', 'Back'],
        focus: 'Upper Body Volume',
        exercises: [
          { id: 'f3e1', name: 'Incline Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=SrqOu55lrYU' },
          { id: 'f3e2', name: 'T-Bar Rows', sets: '3', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=j3Igk5nyZE4' },
          { id: 'f3e3', name: 'Cable Flyes', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' }
        ]
      }
    ],
    benefits: [
      'Builds impressive upper body strength',
      'Focus on compound movements',
      'Perfect for intermediate lifters',
      'Balanced push/pull training'
    ]
  },
  {
    id: '4',
    name: "Whole Body Split",
    goal: 'Hypertrophy',
    frequency: '6/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '12 WEEKS',
    focus: 'Whole Body Development',
    description: 'Ett komplett helkroppsprogram med fokus på alla muskelgrupper fördelat över 6 träningsdagar per vecka för optimal utveckling.',
    weeklyPlan: [
      {
        day: 'Måndag',
        muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
        focus: 'Överkropp: Press',
        exercises: [
          { id: 'm4e1', name: 'Bench Press', sets: '4', reps: '8-10', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'm4e2', name: 'Incline Dumbbell Press', sets: '3', reps: '10-12', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'm4e3', name: 'Tricep Pushdowns', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' },
          { id: 'm4e4', name: 'Overhead Tricep Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' },
          { id: 'm4e5', name: 'Dumbbell Shoulder Press', sets: '3', reps: '10-12', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=qEwK6vCS4VQ' },
          { id: 'm4e6', name: 'Lateral Raises', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' }
        ]
      },
      {
        day: 'Tisdag',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Ben (framsida + baksida + glute)',
        exercises: [
          { id: 't4e1', name: 'Back Squat', sets: '3', reps: '8-10', rest: '3 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 't4e2', name: 'Leg Press', sets: '2', reps: '10-12', rest: '2 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 't4e3', name: 'Romanian Deadlift', sets: '4', reps: '10-12', rest: '2 min', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 't4e4', name: 'Hip Thrusts', sets: '4', reps: '12-15', rest: '90 sek', tags: ['Glutes'], videoUrl: 'https://www.youtube.com/watch?v=LM8XHLYJoYs' },
          { id: 't4e5', name: 'Standing Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' },
          { id: 't4e6', name: 'Seated Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Back', 'Biceps', 'Forearms'],
        focus: 'Överkropp: Drag',
        exercises: [
          { id: 'o4e1', name: 'Deadlift', sets: '3', reps: '6-8', rest: '3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 'o4e2', name: 'Lat Pulldowns', sets: '2', reps: '8-10', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 'o4e3', name: 'Cable Rows', sets: '2', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'o4e4', name: 'Barbell Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'o4e5', name: 'Incline Dumbbell Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'o4e6', name: 'Wrist Curls', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Forearms'], videoUrl: 'https://www.youtube.com/watch?v=qMtyhDDJ3FE' }
        ]
      },
      {
        day: 'Torsdag',
        muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
        focus: 'Pressfokus igen',
        exercises: [
          { id: 'to4e1', name: 'Dumbbell Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'to4e2', name: 'Cable Flyes', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' },
          { id: 'to4e3', name: 'Skull Crushers', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' },
          { id: 'to4e4', name: 'Tricep Pushdowns', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' },
          { id: 'to4e5', name: 'Arnold Press', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'to4e6', name: 'Front Raises', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=-t7fuZ0KhDA' }
        ]
      },
      {
        day: 'Fredag',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Ben igen',
        exercises: [
          { id: 'f4e1', name: 'Front Squat', sets: '3', reps: '8-10', rest: '2-3 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=v-mQm_droHg' },
          { id: 'f4e2', name: 'Hack Squat', sets: '2', reps: '10-12', rest: '2 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=0tn5K9NlC8I' },
          { id: 'f4e3', name: 'Leg Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'f4e4', name: 'Bulgarian Split Squats', sets: '4', reps: '12-15', rest: '90 sek', tags: ['Glutes'], videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE' },
          { id: 'f4e5', name: 'Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' },
          { id: 'f4e6', name: 'Single Leg Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' }
        ]
      },
      {
        day: 'Lördag',
        muscleGroups: ['Back', 'Biceps', 'Forearms'],
        focus: 'Rygg & Armar',
        exercises: [
          { id: 'l4e1', name: 'Pull-ups', sets: '3', reps: '6-8', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'l4e2', name: 'Barbell Rows', sets: '2', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 'l4e3', name: 'Preacher Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=Gydpc2Z9fng' },
          { id: 'l4e4', name: 'Concentration Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=0AUGkch3tzc' },
          { id: 'l4e5', name: 'Hammer Curls', sets: '3', reps: '15-20', rest: '60 sek', tags: ['Forearms'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' },
          { id: 'l4e6', name: 'Reverse Wrist Curls', sets: '3', reps: '15-20', rest: '45 sek', tags: ['Forearms'], videoUrl: 'https://www.youtube.com/watch?v=K7nZeGxb23w' }
        ]
      }
    ],
    benefits: [
      'Komplett helkroppsutveckling med fokus på alla muskelgrupper',
      '6-dagars split för maximal träningsvolym',
      'Balanserad fördelning mellan press- och dragövningar',
      'Optimal återhämtning genom att rotera muskelgrupper',
      'Perfekt för att bygga både styrka och muskelmassa'
    ]
  },
  {
    id: '5',
    name: 'Gabbelito',
    goal: 'Hypertrophy',
    frequency: '5/WEEK',
    difficulty: 'ADVANCED',
    duration: '16 WEEKS',
    focus: 'Whole Body Mass Building',
    description: 'Ett avancerat 5-dagars hypertrofiprogram: Push/Pull/Legs, dedikerad arm- & axeldag, upper + weak points. 20+ set/vecka biceps/triceps.',
    weeklyPlan: [
      {
        day: 'Måndag',
        muscleGroups: ['Chest', 'Shoulders'],
        focus: 'Push (Chest & Front Delts Focus)',
        exercises: [
          { id: 'm5e1', name: 'Bench Press', sets: '4', reps: '5-7', rest: '2-3 min', tags: ['Chest'], notes: 'Tung start', videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'm5e2', name: 'Incline Dumbbell Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Upper Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'm5e3', name: 'Machine Chest Press', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'm5e4', name: 'Cable Fly (låg till hög)', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Upper Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' },
          { id: 'm5e5', name: 'Lateral Raises (light)', sets: '3', reps: '15-20', rest: '60 sek', tags: ['Side Delts'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' }
        ]
      },
      {
        day: 'Tisdag',
        muscleGroups: ['Back', 'Shoulders'],
        focus: 'Pull (Back & Rear Delts Focus)',
        exercises: [
          { id: 't5e1', name: 'Weighted Pull-ups', sets: '4', reps: '6-8', rest: '2 min', tags: ['Lats'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 't5e2', name: 'Barbell Row', sets: '4', reps: '8-10', rest: '2 min', tags: ['Mid Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 't5e3', name: 'Chest Supported Row', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Upper Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 't5e4', name: 'Lat Pulldown (wide grip)', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Lats'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 't5e5', name: 'Face Pulls', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Rear Delts'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: 't5e6', name: 'Reverse Pec Deck', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Rear Delts'], videoUrl: 'https://www.youtube.com/watch?v=JoCRRZ3zRtI' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes'],
        focus: 'Legs (Quads, Hamstrings, Glutes)',
        exercises: [
          { id: 'o5e1', name: 'Back Squat', sets: '4', reps: '6-8', rest: '3 min', tags: ['Quads', 'Glutes'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'o5e2', name: 'Romanian Deadlift', sets: '4', reps: '8-10', rest: '2 min', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'o5e3', name: 'Leg Press', sets: '3', reps: '12-15', rest: '2 min', tags: ['Quads'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'o5e4', name: 'Leg Curl (lying)', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Hamstrings'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'o5e5', name: 'Bulgarian Split Squat', sets: '3', reps: '10-12/leg', rest: '90 sek', tags: ['Quads', 'Glutes'], videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE' },
          { id: 'o5e6', name: 'Hip Abduction Machine', sets: '3', reps: '15-20', rest: '60 sek', tags: ['Glutes'], videoUrl: 'https://www.youtube.com/watch?v=G_8U9hIelF8' }
        ]
      },
      {
        day: 'Torsdag',
        muscleGroups: ['Shoulders', 'Biceps', 'Triceps'],
        focus: 'Arms & Delts (The Gun Show)',
        exercises: [
          { id: 'to5e1', name: 'Seated Dumbbell Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Front/Side Delts'], notes: 'Tung start', videoUrl: 'https://www.youtube.com/watch?v=qEwK6vCS4VQ' },
          { id: 'to5e2', name: 'Barbell Curls', sets: '4', reps: '8-10', rest: '90 sek', tags: ['Biceps'], notes: 'Massbyggare', videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'to5e3', name: 'Skull Crushers (EZ-bar)', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Triceps'], notes: 'Massbyggare', videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' },
          { id: 'to5e4', name: 'Lateral Raises (cable)', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Side Delts'], notes: 'Konstant spänning', videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'to5e5', name: 'Incline Dumbbell Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps'], notes: 'Stretch-fokus, långt huvud', videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'to5e6', name: 'Close-Grip Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Triceps'], notes: 'Tungt', videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' },
          { id: 'to5e7', name: 'Cable Curls (straight bar)', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], notes: 'Pump', videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' },
          { id: 'to5e8', name: 'Tricep Pushdowns (rope)', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], notes: 'Pump', videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' },
          { id: 'to5e9', name: 'Front Raises (plate)', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Front Delts'], notes: 'Brännare', videoUrl: 'https://www.youtube.com/watch?v=-t7fuZ0KhDA' }
        ]
      },
      {
        day: 'Fredag',
        muscleGroups: ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Calves'],
        focus: 'Upper Body & Weak Points',
        exercises: [
          { id: 'f5e1', name: 'Dumbbell Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'f5e2', name: 'Cable Row', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'f5e3', name: 'Arnold Press', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Delts'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'f5e4', name: 'Pec Deck', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=JoCRRZ3zRtI' },
          { id: 'f5e5', name: 'Straight-Arm Pulldown', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Lats'], videoUrl: 'https://www.youtube.com/watch?v=hlHx7prnH64' },
          { id: 'f5e6', name: 'Hammer Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps', 'Brachialis'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' },
          { id: 'f5e7', name: 'Overhead Cable Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' },
          { id: 'f5e8', name: 'Standing Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Calves'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      }
    ],
    benefits: [
      'Torsdag = ren arm/axel-dag (32 set totalt). Biceps/triceps borttagna från måndag/tisdag.',
      'Bröst 24 set/vecka, rygg 21 set. Ökad volym jämfört med tidigare.',
      'Balanserat 20+ set/vecka biceps/triceps. Side delts 17 set för "capped" look.',
      'Progression: Når du övre rep-range → öka vikt 2,5–5 kg. Torsdag: pump & spänning före maxvikt.'
    ]
  },
  {
    id: '6',
    name: '5-dagars split med vila',
    goal: 'Hypertrophy',
    frequency: '5/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '12 WEEKS',
    focus: 'Balanced Muscle Building',
    description: 'En balanserad 5-dagars split med inbyggd vila för optimal återhämtning och muskeltillväxt.',
    weeklyPlan: [
      {
        day: 'Måndag',
        muscleGroups: ['Chest', 'Triceps'],
        focus: 'Bröst & Triceps',
        exercises: [
          { id: 'm6e1', name: 'Bench Press', sets: '4', reps: '8-10', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'm6e2', name: 'Incline Dumbbell Press', sets: '4', reps: '10-12', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'm6e3', name: 'Cable Flyes', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' },
          { id: 'm6e4', name: 'Tricep Pushdowns', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' },
          { id: 'm6e5', name: 'Overhead Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' }
        ]
      },
      {
        day: 'Tisdag',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Rygg & Biceps',
        exercises: [
          { id: 't6e1', name: 'Deadlift', sets: '3', reps: '5-6', rest: '3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 't6e2', name: 'Lat Pulldowns', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 't6e3', name: 'Barbell Rows', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 't6e4', name: 'Barbell Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 't6e5', name: 'Hammer Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Rest'],
        focus: 'Vila',
        exercises: [
          { id: 'o6e1', name: 'Vila / Återhämtning', sets: '-', reps: '-', tags: ['Rest'] }
        ]
      },
      {
        day: 'Torsdag',
        muscleGroups: ['Shoulders', 'Traps'],
        focus: 'Axlar & Nacke',
        exercises: [
          { id: 'to6e1', name: 'Overhead Press', sets: '4', reps: '8-10', rest: '2-3 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'to6e2', name: 'Arnold Press', sets: '3', reps: '10-12', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'to6e3', name: 'Lateral Raises', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'to6e4', name: 'Face Pulls', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: 'to6e5', name: 'Shrugs', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Traps'], videoUrl: 'https://www.youtube.com/watch?v=cJRVVxmytaM' }
        ]
      },
      {
        day: 'Fredag',
        muscleGroups: ['Legs'],
        focus: 'Ben (komplett)',
        exercises: [
          { id: 'f6e1', name: 'Back Squat', sets: '4', reps: '6-8', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'f6e2', name: 'Romanian Deadlift', sets: '4', reps: '8-10', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'f6e3', name: 'Leg Press', sets: '3', reps: '12-15', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'f6e4', name: 'Leg Extensions', sets: '3', reps: '15-20', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0' },
          { id: 'f6e5', name: 'Leg Curls', sets: '3', reps: '15-20', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'f6e6', name: 'Calf Raises', sets: '5', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      },
      {
        day: 'Lördag',
        muscleGroups: ['Arms', 'Core'],
        focus: 'Armar & Core',
        exercises: [
          { id: 'l6e1', name: 'Close-Grip Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' },
          { id: 'l6e2', name: 'Barbell Curls', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'l6e3', name: 'Skull Crushers', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' },
          { id: 'l6e4', name: 'Preacher Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=Gydpc2Z9fng' },
          { id: 'l6e5', name: 'Plank', sets: '3', reps: '60 sek', rest: '60 sek', tags: ['Core'], videoUrl: 'https://www.youtube.com/watch?v=pSHjTRCQW-0' },
          { id: 'l6e6', name: 'Hanging Leg Raises', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Core'], videoUrl: 'https://www.youtube.com/watch?v=JB2oyawG9KI' }
        ]
      }
    ],
    benefits: [
      'Inbyggd vilodag för optimal återhämtning',
      'Balanserad fördelning av muskelgrupper',
      'Perfekt för intermediate-lifters',
      'Fokus på både styrka och hypertrofi'
    ]
  },
  {
    id: '7',
    name: 'PPLUL (Push/Pull/Legs/Upper/Lower)',
    goal: 'Hypertrophy',
    frequency: '5/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '12 WEEKS',
    focus: 'High Frequency Training',
    description: 'En hybrid mellan PPL och Upper/Lower som ger hög frekvens och optimal volymfördelning.',
    weeklyPlan: [
      {
        day: 'Måndag - Push',
        muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
        focus: 'Bröst, Axlar, Triceps',
        exercises: [
          { id: 'pplul1e1', name: 'Bench Press', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'pplul1e2', name: 'Incline Dumbbell Press', sets: '3', reps: '10-12', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'pplul1e3', name: 'Overhead Press', sets: '3', reps: '8-10', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'pplul1e4', name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'pplul1e5', name: 'Tricep Pushdowns', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' }
        ]
      },
      {
        day: 'Tisdag - Pull',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Rygg & Biceps',
        exercises: [
          { id: 'pplul2e1', name: 'Deadlift', sets: '3', reps: '5-6', rest: '3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 'pplul2e2', name: 'Pull-ups', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'pplul2e3', name: 'Barbell Rows', sets: '3', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 'pplul2e4', name: 'Face Pulls', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: 'pplul2e5', name: 'Barbell Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' }
        ]
      },
      {
        day: 'Onsdag - Legs',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Ben (komplett)',
        exercises: [
          { id: 'pplul3e1', name: 'Back Squat', sets: '4', reps: '6-8', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'pplul3e2', name: 'Romanian Deadlift', sets: '3', reps: '8-10', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'pplul3e3', name: 'Leg Press', sets: '3', reps: '12-15', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'pplul3e4', name: 'Leg Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'pplul3e5', name: 'Calf Raises', sets: '5', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      },
      {
        day: 'Torsdag - Upper',
        muscleGroups: ['Chest', 'Back', 'Shoulders', 'Arms'],
        focus: 'Överkropp (volym)',
        exercises: [
          { id: 'pplul4e1', name: 'Dumbbell Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'pplul4e2', name: 'Lat Pulldowns', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 'pplul4e3', name: 'Cable Rows', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'pplul4e4', name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'pplul4e5', name: 'Incline Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'pplul4e6', name: 'Overhead Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' }
        ]
      },
      {
        day: 'Fredag - Lower',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Underkropp (volym)',
        exercises: [
          { id: 'pplul5e1', name: 'Front Squat', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=v-mQm_droHg' },
          { id: 'pplul5e2', name: 'Hip Thrusts', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=LM8XHLYJoYs' },
          { id: 'pplul5e3', name: 'Bulgarian Split Squats', sets: '3', reps: '10-12/leg', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE' },
          { id: 'pplul5e4', name: 'Leg Extensions', sets: '3', reps: '15-20', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0' },
          { id: 'pplul5e5', name: 'Seated Calf Raises', sets: '5', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' }
        ]
      }
    ],
    benefits: [
      'Hög träningsfrekvens för alla muskelgrupper',
      'Bra balans mellan specifikt och generellt arbete',
      'Optimal för intermediate till advanced',
      'Flexibel struktur som kan anpassas'
    ]
  },
  {
    id: '8',
    name: 'Upper/Lower Split',
    goal: 'Strength & Hypertrophy',
    frequency: '4/WEEK',
    difficulty: 'BEGINNER',
    duration: '8 WEEKS',
    focus: 'Full Body Development',
    description: 'Klassisk Upper/Lower-split. Perfekt för nybörjare och intermediate som vill bygga en solid bas.',
    weeklyPlan: [
      {
        day: 'Måndag - Upper A',
        muscleGroups: ['Chest', 'Back', 'Shoulders', 'Arms'],
        focus: 'Överkropp (styrka)',
        exercises: [
          { id: 'ul1e1', name: 'Bench Press', sets: '4', reps: '5-6', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'ul1e2', name: 'Barbell Rows', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 'ul1e3', name: 'Overhead Press', sets: '3', reps: '6-8', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'ul1e4', name: 'Lat Pulldowns', sets: '3', reps: '8-10', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 'ul1e5', name: 'Barbell Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'ul1e6', name: 'Tricep Pushdowns', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' }
        ]
      },
      {
        day: 'Tisdag - Lower A',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Underkropp (knäböj fokus)',
        exercises: [
          { id: 'ul2e1', name: 'Back Squat', sets: '4', reps: '5-6', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'ul2e2', name: 'Romanian Deadlift', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'ul2e3', name: 'Leg Press', sets: '3', reps: '10-12', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'ul2e4', name: 'Leg Curls', sets: '3', reps: '12-15', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'ul2e5', name: 'Standing Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' },
          { id: 'ul2e6', name: 'Plank', sets: '3', reps: '45-60 sek', rest: '60 sek', tags: ['Core'], videoUrl: 'https://www.youtube.com/watch?v=pSHjTRCQW-0' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Rest'],
        focus: 'Vila',
        exercises: [
          { id: 'ul3e1', name: 'Vila / Återhämtning', sets: '-', reps: '-', tags: ['Rest'] }
        ]
      },
      {
        day: 'Torsdag - Upper B',
        muscleGroups: ['Chest', 'Back', 'Shoulders', 'Arms'],
        focus: 'Överkropp (volym)',
        exercises: [
          { id: 'ul4e1', name: 'Incline Dumbbell Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'ul4e2', name: 'Pull-ups', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'ul4e3', name: 'Dumbbell Shoulder Press', sets: '3', reps: '8-10', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=qEwK6vCS4VQ' },
          { id: 'ul4e4', name: 'Cable Rows', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'ul4e5', name: 'Incline Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'ul4e6', name: 'Overhead Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' }
        ]
      },
      {
        day: 'Fredag - Lower B',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Underkropp (marklyft fokus)',
        exercises: [
          { id: 'ul5e1', name: 'Deadlift', sets: '3', reps: '3-5', rest: '3-4 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 'ul5e2', name: 'Front Squat', sets: '3', reps: '6-8', rest: '2-3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=v-mQm_droHg' },
          { id: 'ul5e3', name: 'Hip Thrusts', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=LM8XHLYJoYs' },
          { id: 'ul5e4', name: 'Bulgarian Split Squats', sets: '3', reps: '10-12/leg', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE' },
          { id: 'ul5e5', name: 'Seated Calf Raises', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' },
          { id: 'ul5e6', name: 'Hanging Leg Raises', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Core'], videoUrl: 'https://www.youtube.com/watch?v=JB2oyawG9KI' }
        ]
      }
    ],
    benefits: [
      'Perfekt för nybörjare - enkel struktur',
      'Bra balans mellan över- och underkropp',
      'Gott om återhämtning mellan pass',
      'Bygger både styrka och muskelmassa'
    ]
  },
  {
    id: '9',
    name: '4-dagars PPL + Upper',
    goal: 'Hypertrophy',
    frequency: '4/WEEK',
    difficulty: 'BEGINNER',
    duration: '8 WEEKS',
    focus: 'Balanced 4-Day Split',
    description: 'En 4-dagars variant av PPL med en extra överkroppsdag. Perfekt för de med begränsad tid.',
    weeklyPlan: [
      {
        day: 'Måndag - Push',
        muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
        focus: 'Bröst, Axlar, Triceps',
        exercises: [
          { id: '4ppl1e1', name: 'Bench Press', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: '4ppl1e2', name: 'Incline Dumbbell Press', sets: '3', reps: '10-12', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: '4ppl1e3', name: 'Overhead Press', sets: '3', reps: '8-10', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: '4ppl1e4', name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: '4ppl1e5', name: 'Tricep Pushdowns', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' }
        ]
      },
      {
        day: 'Tisdag - Pull',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Rygg & Biceps',
        exercises: [
          { id: '4ppl2e1', name: 'Deadlift', sets: '3', reps: '5-6', rest: '3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: '4ppl2e2', name: 'Pull-ups', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: '4ppl2e3', name: 'Barbell Rows', sets: '3', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: '4ppl2e4', name: 'Face Pulls', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: '4ppl2e5', name: 'Barbell Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' }
        ]
      },
      {
        day: 'Onsdag',
        muscleGroups: ['Rest'],
        focus: 'Vila',
        exercises: [
          { id: '4ppl3e1', name: 'Vila', sets: '-', reps: '-', tags: ['Rest'] }
        ]
      },
      {
        day: 'Torsdag - Legs',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Ben (komplett)',
        exercises: [
          { id: '4ppl4e1', name: 'Back Squat', sets: '4', reps: '6-8', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: '4ppl4e2', name: 'Romanian Deadlift', sets: '3', reps: '8-10', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: '4ppl4e3', name: 'Leg Press', sets: '3', reps: '12-15', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: '4ppl4e4', name: 'Leg Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: '4ppl4e5', name: 'Calf Raises', sets: '5', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      },
      {
        day: 'Fredag - Upper',
        muscleGroups: ['Chest', 'Back', 'Shoulders', 'Arms'],
        focus: 'Överkropp (volym)',
        exercises: [
          { id: '4ppl5e1', name: 'Dumbbell Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: '4ppl5e2', name: 'Lat Pulldowns', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: '4ppl5e3', name: 'Cable Rows', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: '4ppl5e4', name: 'Lateral Raises', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: '4ppl5e5', name: 'Incline Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: '4ppl5e6', name: 'Overhead Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' }
        ]
      }
    ],
    benefits: [
      'Perfekt för de med begränsad tid (4 pass/vecka)',
      'Bra balans mellan alla muskelgrupper',
      'Enkel att följa och progressivt överbelasta',
      'Bra för nybörjare och intermediate'
    ]
  },
  {
    id: '10',
    name: '5-dagars Body Part Split (Bro Split)',
    goal: 'Hypertrophy',
    frequency: '5/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '10 WEEKS',
    focus: 'Maximum Muscle Isolation',
    description: 'Klassisk bodybuilding-split där du tränar en muskelgrupp per dag. Perfekt för avancerad muskelisolation och pump.',
    weeklyPlan: [
      {
        day: 'Måndag - Chest',
        muscleGroups: ['Chest'],
        focus: 'Bröst (massbyggare)',
        exercises: [
          { id: 'bro1e1', name: 'Bench Press', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'bro1e2', name: 'Incline Barbell Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=SrqOu55lrYU' },
          { id: 'bro1e3', name: 'Dumbbell Flyes', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=eozdVDA78K0' },
          { id: 'bro1e4', name: 'Cable Crossovers', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=taI4XduLpTk' },
          { id: 'bro1e5', name: 'Dips (leaning forward)', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=2z8J1crjkD8' }
        ]
      },
      {
        day: 'Tisdag - Back',
        muscleGroups: ['Back'],
        focus: 'Rygg (bredd & tjocklek)',
        exercises: [
          { id: 'bro2e1', name: 'Deadlift', sets: '3', reps: '5-6', rest: '3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 'bro2e2', name: 'Pull-ups', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'bro2e3', name: 'Barbell Rows', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 'bro2e4', name: 'Lat Pulldowns', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 'bro2e5', name: 'T-Bar Rows', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=j3Igk5nyZE4' },
          { id: 'bro2e6', name: 'Straight-Arm Pulldowns', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=hlHx7prnH64' }
        ]
      },
      {
        day: 'Onsdag - Shoulders',
        muscleGroups: ['Shoulders'],
        focus: 'Axlar (3 huvuden)',
        exercises: [
          { id: 'bro3e1', name: 'Overhead Press', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'bro3e2', name: 'Arnold Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'bro3e3', name: 'Lateral Raises', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'bro3e4', name: 'Face Pulls', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: 'bro3e5', name: 'Front Raises', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=-t7fuZ0KhDA' },
          { id: 'bro3e6', name: 'Shrugs', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=cJRVVxmytaM' }
        ]
      },
      {
        day: 'Torsdag - Legs',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Ben (quads, hamstrings, vader)',
        exercises: [
          { id: 'bro4e1', name: 'Back Squat', sets: '4', reps: '6-8', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'bro4e2', name: 'Leg Press', sets: '4', reps: '10-12', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'bro4e3', name: 'Romanian Deadlift', sets: '4', reps: '8-10', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'bro4e4', name: 'Leg Extensions', sets: '4', reps: '12-15', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0' },
          { id: 'bro4e5', name: 'Leg Curls', sets: '4', reps: '12-15', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'bro4e6', name: 'Standing Calf Raises', sets: '5', reps: '15-20', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' },
          { id: 'bro4e7', name: 'Seated Calf Raises', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' }
        ]
      },
      {
        day: 'Fredag - Arms',
        muscleGroups: ['Biceps', 'Triceps', 'Forearms'],
        focus: 'Armar (biceps, triceps, underarmar)',
        exercises: [
          { id: 'bro5e1', name: 'Barbell Curls', sets: '4', reps: '8-10', rest: '90 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'bro5e2', name: 'Close-Grip Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' },
          { id: 'bro5e3', name: 'Incline Dumbbell Curls', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'bro5e4', name: 'Skull Crushers', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' },
          { id: 'bro5e5', name: 'Preacher Curls', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=Gydpc2Z9fng' },
          { id: 'bro5e6', name: 'Tricep Pushdowns', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' },
          { id: 'bro5e7', name: 'Hammer Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' },
          { id: 'bro5e8', name: 'Overhead Extensions', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=ns-RGsbz9XU' },
          { id: 'bro5e9', name: 'Wrist Curls', sets: '4', reps: '15-20', rest: '45 sek', tags: ['Arms'], videoUrl: 'https://www.youtube.com/watch?v=qMtyhDDJ3FE' }
        ]
      }
    ],
    benefits: [
      'Maximal fokus på en muskelgrupp per dag',
      'Hög volym per muskelgrupp',
      'Perfekt för avancerad muskelisolation',
      'Klassisk bodybuilding-metod'
    ]
  },
  {
    id: '11',
    name: '5-dagars PPL (modifierad)',
    goal: 'Hypertrophy',
    frequency: '5/WEEK',
    difficulty: 'INTERMEDIATE',
    duration: '12 WEEKS',
    focus: 'Modified Push/Pull/Legs',
    description: 'En modifierad 5-dagars PPL-variant med extra fokus på svaga punkter och volymfördelning.',
    weeklyPlan: [
      {
        day: 'Måndag - Push A',
        muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
        focus: 'Bröst & Axlar fokus',
        exercises: [
          { id: '5ppl1e1', name: 'Bench Press', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: '5ppl1e2', name: 'Incline Barbell Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=SrqOu55lrYU' },
          { id: '5ppl1e3', name: 'Overhead Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: '5ppl1e4', name: 'Lateral Raises', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: '5ppl1e5', name: 'Tricep Pushdowns', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' }
        ]
      },
      {
        day: 'Tisdag - Pull A',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Ryggbredd fokus',
        exercises: [
          { id: '5ppl2e1', name: 'Weighted Pull-ups', sets: '4', reps: '6-8', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: '5ppl2e2', name: 'Lat Pulldowns', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: '5ppl2e3', name: 'Barbell Rows', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: '5ppl2e4', name: 'Straight-Arm Pulldowns', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=hlHx7prnH64' },
          { id: '5ppl2e5', name: 'Barbell Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' }
        ]
      },
      {
        day: 'Onsdag - Legs',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Ben (komplett)',
        exercises: [
          { id: '5ppl3e1', name: 'Back Squat', sets: '4', reps: '6-8', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: '5ppl3e2', name: 'Romanian Deadlift', sets: '4', reps: '8-10', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: '5ppl3e3', name: 'Leg Press', sets: '3', reps: '12-15', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: '5ppl3e4', name: 'Walking Lunges', sets: '3', reps: '12-15/leg', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=L8fvyBHUPew' },
          { id: '5ppl3e5', name: 'Calf Raises', sets: '5', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      },
      {
        day: 'Torsdag - Push B',
        muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
        focus: 'Bröst & Triceps fokus',
        exercises: [
          { id: '5ppl4e1', name: 'Dumbbell Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: '5ppl4e2', name: 'Cable Flyes', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' },
          { id: '5ppl4e3', name: 'Arnold Press', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: '5ppl4e4', name: 'Close-Grip Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' },
          { id: '5ppl4e5', name: 'Skull Crushers', sets: '3', reps: '10-12', rest: '90 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=d_KZxkY_0cM' }
        ]
      },
      {
        day: 'Fredag - Pull B',
        muscleGroups: ['Back', 'Biceps', 'Rear Delts'],
        focus: 'Ryggejock & Armar',
        exercises: [
          { id: '5ppl5e1', name: 'Deadlift', sets: '3', reps: '5-6', rest: '3 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: '5ppl5e2', name: 'T-Bar Rows', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=j3Igk5nyZE4' },
          { id: '5ppl5e3', name: 'Cable Rows', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: '5ppl5e4', name: 'Face Pulls', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: '5ppl5e5', name: 'Incline Dumbbell Curls', sets: '3', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: '5ppl5e6', name: 'Hammer Curls', sets: '3', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' }
        ]
      }
    ],
    benefits: [
      'Modifierad PPL för 5 dagar i veckan',
      'Varierad stimulus för samma muskelgrupper',
      'Extra fokus på svaga punkter',
      'Balanserad volymfördelning'
    ]
  },
  {
    id: '12',
    name: 'Tren Twins',
    goal: 'Hypertrophy',
    frequency: '6/WEEK',
    difficulty: 'ADVANCED',
    duration: '12 WEEKS',
    focus: 'Extreme Volume Training',
    description: 'Högvolymsträning inspirerad av Tren Twins. Extrem volym och intensitet för maximal muskeltillväxt.',
    weeklyPlan: [
      {
        day: 'Måndag - Push A',
        muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
        focus: 'Tung push med fokus på styrka',
        exercises: [
          { id: 'tt1e1', name: 'Bench Press', sets: '5', reps: '5-7', rest: '2-3 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg' },
          { id: 'tt1e2', name: 'Incline Barbell Press', sets: '4', reps: '6-8', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=SrqOu55lrYU' },
          { id: 'tt1e3', name: 'Overhead Press', sets: '4', reps: '6-8', rest: '2 min', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
          { id: 'tt1e4', name: 'Weighted Dips', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=2z8J1crjkD8' },
          { id: 'tt1e5', name: 'Lateral Raises', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'tt1e6', name: 'Close-Grip Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW93' }
        ]
      },
      {
        day: 'Tisdag - Pull A',
        muscleGroups: ['Back', 'Biceps'],
        focus: 'Tung pull med deadlifts',
        exercises: [
          { id: 'tt2e1', name: 'Deadlift', sets: '4', reps: '3-5', rest: '3-4 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=op9kVnSso6Q' },
          { id: 'tt2e2', name: 'Weighted Pull-ups', sets: '5', reps: '6-8', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'tt2e3', name: 'Barbell Rows', sets: '4', reps: '6-8', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ' },
          { id: 'tt2e4', name: 'T-Bar Rows', sets: '4', reps: '8-10', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=j3Igk5nyZE4' },
          { id: 'tt2e5', name: 'Barbell Curls', sets: '4', reps: '8-10', rest: '90 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=kwG2ipFRgfo' },
          { id: 'tt2e6', name: 'Preacher Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=Gydpc2Z9fng' }
        ]
      },
      {
        day: 'Onsdag - Legs A',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Tunga ben med squat fokus',
        exercises: [
          { id: 'tt3e1', name: 'Back Squat', sets: '5', reps: '5-7', rest: '3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=bEv6CCg2BC8' },
          { id: 'tt3e2', name: 'Front Squat', sets: '4', reps: '6-8', rest: '2-3 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=v-mQm_droHg' },
          { id: 'tt3e3', name: 'Romanian Deadlift', sets: '4', reps: '8-10', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=jEy_czb3RKA' },
          { id: 'tt3e4', name: 'Hack Squat', sets: '4', reps: '10-12', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=0tn5K9NlC8I' },
          { id: 'tt3e5', name: 'Leg Extensions', sets: '4', reps: '15-20', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=YyvSfVjQeL0' },
          { id: 'tt3e6', name: 'Standing Calf Raises', sets: '6', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=-qsRtp_PbVM' }
        ]
      },
      {
        day: 'Torsdag - Push B',
        muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
        focus: 'Volym push med pump fokus',
        exercises: [
          { id: 'tt4e1', name: 'Dumbbell Bench Press', sets: '4', reps: '8-10', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
          { id: 'tt4e2', name: 'Incline Dumbbell Press', sets: '4', reps: '10-12', rest: '2 min', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8' },
          { id: 'tt4e3', name: 'Cable Flyes', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Chest'], videoUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o' },
          { id: 'tt4e4', name: 'Arnold Press', sets: '4', reps: '10-12', rest: '90 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=6Z15_WdXmVw' },
          { id: 'tt4e5', name: 'Lateral Raises', sets: '5', reps: '15-20', rest: '60 sek', tags: ['Shoulders'], videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo' },
          { id: 'tt4e6', name: 'Tricep Pushdowns', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Triceps'], videoUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME' }
        ]
      },
      {
        day: 'Fredag - Pull B',
        muscleGroups: ['Back', 'Biceps', 'Rear Delts'],
        focus: 'Volym pull med bredd fokus',
        exercises: [
          { id: 'tt5e1', name: 'Lat Pulldowns', sets: '5', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc' },
          { id: 'tt5e2', name: 'Cable Rows', sets: '5', reps: '10-12', rest: '90 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=GZbfZ033f74' },
          { id: 'tt5e3', name: 'Pull-ups', sets: '4', reps: 'max', rest: '2 min', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
          { id: 'tt5e4', name: 'Face Pulls', sets: '5', reps: '15-20', rest: '60 sek', tags: ['Back'], videoUrl: 'https://www.youtube.com/watch?v=rep-qVOkqgk' },
          { id: 'tt5e5', name: 'Incline Dumbbell Curls', sets: '4', reps: '10-12', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=soxrZlIl35U' },
          { id: 'tt5e6', name: 'Hammer Curls', sets: '4', reps: '12-15', rest: '60 sek', tags: ['Biceps'], videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4' }
        ]
      },
      {
        day: 'Lördag - Legs B',
        muscleGroups: ['Quads', 'Hamstrings', 'Glutes', 'Calves'],
        focus: 'Volym ben med isolering',
        exercises: [
          { id: 'tt6e1', name: 'Leg Press', sets: '5', reps: '12-15', rest: '2 min', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },
          { id: 'tt6e2', name: 'Bulgarian Split Squats', sets: '4', reps: '10-12/leg', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE' },
          { id: 'tt6e3', name: 'Hip Thrusts', sets: '5', reps: '12-15', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=LM8XHLYJoYs' },
          { id: 'tt6e4', name: 'Leg Curls', sets: '5', reps: '12-15', rest: '60 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=1Tq3QdYUuHs' },
          { id: 'tt6e5', name: 'Walking Lunges', sets: '4', reps: '12-15/leg', rest: '90 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=L8fvyBHUPew' },
          { id: 'tt6e6', name: 'Seated Calf Raises', sets: '6', reps: '15-20', rest: '45 sek', tags: ['Legs'], videoUrl: 'https://www.youtube.com/watch?v=3h6d2r0YbLM' }
        ]
      },
      {
        day: 'Söndag',
        muscleGroups: ['Rest'],
        focus: 'Vila / Återhämtning',
        exercises: [
          { id: 'tt7e1', name: 'Vila', sets: '-', reps: '-', tags: ['Rest'] }
        ]
      }
    ],
    benefits: [
      'Extrem träningsvolym för maximal tillväxt',
      'Dubbel frekvens för alla muskelgrupper',
      'Perfekt för advanced lifters',
      'Intensivt och utmanande program'
    ]
  }
];

export const getProgramById = (id: string): WorkoutProgram | undefined => {
  return workoutPrograms.find(program => program.id === id);
};

export const getAllPrograms = (): WorkoutProgram[] => {
  return workoutPrograms;
};

// Additional workout programs (legacy compatibility)
export const additionalPrograms: WorkoutProgram[] = [];

// Combine all programs (legacy compatibility)
export const allWorkoutPrograms = workoutPrograms;
