
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, Calculator, TrendingUp, TrendingDown } from 'lucide-react';

type Gender = 'male' | 'female';
type ActivityLevel = 'sedentary' | 'lightly' | 'moderately' | 'very' | 'extra';
type GoalType = 'lose' | 'gain' | null;
type TimeUnit = 'weeks' | 'months';

type Results = {
  bmr: number;
  tdee: number;
  loss: number;
  gain: number;
};

type GoalResults = {
    goalCalories: number;
    weeklyChange: number;
};

const activityFactors: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  lightly: 1.375,
  moderately: 1.55,
  very: 1.725,
  extra: 1.9,
};

export default function CalorieCalculatorPage() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('sedentary');
  const [results, setResults] = useState<Results | null>(null);
  const [error, setError] = useState('');

  const [activeGoal, setActiveGoal] = useState<GoalType>(null);
  const [targetWeight, setTargetWeight] = useState('');
  const [timeValue, setTimeValue] = useState('');
  const [timeUnit, setTimeUnit] = useState<TimeUnit>('weeks');
  const [goalResults, setGoalResults] = useState<GoalResults | null>(null);
  const [goalError, setGoalError] = useState('');

  const calculateCalories = (e: React.FormEvent) => {
    e.preventDefault();
    setResults(null);
    setActiveGoal(null);
    setGoalResults(null);
    setGoalError('');
    setTargetWeight('');
    setTimeValue('');
    
    const ageNum = parseInt(age);
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (isNaN(ageNum) || isNaN(weightNum) || isNaN(heightNum) || ageNum <= 0 || weightNum <= 0 || heightNum <= 0) {
      setError('Please enter valid, positive numbers for age, weight, and height.');
      return;
    }
    setError('');

    let bmr: number;
    if (gender === 'male') {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    const tdee = bmr * activityFactors[activityLevel];

    setResults({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      loss: Math.round(tdee - 500),
      gain: Math.round(tdee + 500),
    });
  };

  const calculateGoalCalories = (e: React.FormEvent) => {
    e.preventDefault();
    setGoalResults(null);

    const targetWeightNum = parseFloat(targetWeight);
    const timeValueNum = parseInt(timeValue);
    const currentWeightNum = parseFloat(weight);

    if (isNaN(targetWeightNum) || isNaN(timeValueNum) || targetWeightNum <= 30 || timeValueNum <= 0) {
      setGoalError('Please enter a valid target weight and timeframe.');
      return;
    }

    const timeInDays = timeUnit === 'weeks' ? timeValueNum * 7 : timeValueNum * 30;
    if (timeInDays < 7) {
        setGoalError('Timeframe must be at least 1 week.');
        return;
    }

    const totalCalorieChange = (currentWeightNum - targetWeightNum) * 7700;
    const dailyCalorieChange = totalCalorieChange / timeInDays;

    if (!results) {
        setGoalError('Please calculate your TDEE first.');
        return;
    }
    
    const goalCalories = results.tdee - dailyCalorieChange;
    
    if (goalCalories < 1200) {
        setGoalError('Warning: Daily calories are below the recommended minimum of 1200. This could be unsafe. Please consult a professional or choose a longer timeframe.');
    } else {
        setGoalError('');
    }

    setGoalResults({
        goalCalories: Math.round(goalCalories),
        weeklyChange: parseFloat(((dailyCalorieChange * 7) / 7700).toFixed(2)),
    });
  };

  const handleGoalSelection = (goal: GoalType) => {
    setActiveGoal(goal);
    setGoalResults(null);
    setGoalError('');
    setTargetWeight('');
    setTimeValue('');
  };


  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 bg-card border-b shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center gap-2 text-primary">
                    <ShieldAlert className="w-8 h-8" />
                    <h1 className="text-2xl font-bold">MediVault</h1>
                </Link>
                 <nav className="hidden md:flex items-center gap-4">
                    <Button variant="ghost" asChild>
                        <Link href="/emergency">Emergency</Link>
                    </Button>
                    <Button variant="ghost" asChild>
                        <Link href="/login">Login</Link>
                    </Button>
                </nav>
            </div>
        </div>
      </header>
       <main className="flex-grow flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg">
          <form onSubmit={calculateCalories}>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-primary flex items-center justify-center gap-3">
                <Calculator className="w-8 h-8" />
                Daily Calorie Calculator
              </CardTitle>
              <CardDescription>
                Estimate your daily calorie needs with the Mifflin-St Jeor equation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="e.g., 30" value={age} onChange={(e) => setAge(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <RadioGroup defaultValue="male" value={gender} onValueChange={(val: Gender) => setGender(val)} className="flex items-center pt-2 gap-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                  </RadioGroup>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" placeholder="e.g., 70" value={weight} onChange={(e) => setWeight(e.target.value)} required />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" type="number" placeholder="e.g., 175" value={height} onChange={(e) => setHeight(e.target.value)} required />
                </div>
              </div>

               <div className="space-y-2">
                  <Label htmlFor="activity-level">Activity Level</Label>
                  <Select onValueChange={(val: ActivityLevel) => setActivityLevel(val)} defaultValue="sedentary">
                    <SelectTrigger id="activity-level">
                      <SelectValue placeholder="Select your activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                      <SelectItem value="lightly">Lightly active (light exercise/sports 1-3 days/week)</SelectItem>
                      <SelectItem value="moderately">Moderately active (moderate exercise/sports 3-5 days/week)</SelectItem>
                      <SelectItem value="very">Very active (hard exercise/sports 6-7 days/week)</SelectItem>
                      <SelectItem value="extra">Extra active (very hard exercise & physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button type="submit" size="lg" className="w-full md:w-auto" variant="destructive">
                Calculate
              </Button>
            </CardFooter>
          </form>

          {results && (
            <div className="p-6 pt-0 space-y-6">
                <div className="p-6 bg-muted/30 rounded-lg space-y-4 text-center">
                    <div>
                        <p className="text-sm text-muted-foreground">Calories to maintain weight (TDEE)</p>
                        <p className="text-4xl font-bold text-primary">{results.tdee}</p>
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t">
                        <div className="p-3 bg-background rounded">
                           <p className="text-sm text-muted-foreground">Basal Metabolic Rate (BMR)</p>
                           <p className="text-2xl font-semibold">{results.bmr}</p>
                        </div>
                        <div className="p-3 bg-background rounded">
                           <p className="text-sm text-muted-foreground">For Weight Loss (~0.5kg/week)</p>
                           <p className="text-2xl font-semibold text-secondary">{results.loss}</p>
                        </div>
                        <div className="p-3 bg-background rounded">
                           <p className="text-sm text-muted-foreground">For Weight Gain (~0.5kg/week)</p>
                           <p className="text-2xl font-semibold text-destructive">{results.gain}</p>
                        </div>
                     </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-center text-lg font-semibold text-foreground">Want a more specific plan?</h3>
                    <div className="flex justify-center gap-4">
                        <Button onClick={() => handleGoalSelection('lose')} variant={activeGoal === 'lose' ? 'secondary' : 'outline'}>
                            <TrendingDown className="mr-2"/> Lose Weight
                        </Button>
                        <Button onClick={() => handleGoalSelection('gain')} variant={activeGoal === 'gain' ? 'destructive' : 'outline'}>
                             <TrendingUp className="mr-2"/> Gain Weight
                        </Button>
                    </div>

                    {activeGoal && (
                        <div className="p-6 border rounded-lg bg-background/50">
                            <form onSubmit={calculateGoalCalories} className="space-y-4">
                                <h4 className="font-semibold text-center text-lg">
                                    {activeGoal === 'lose' ? 'Weight Loss Goal' : 'Weight Gain Goal'}
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="target-weight">Target Weight (kg)</Label>
                                        <Input id="target-weight" type="number" placeholder="e.g., 65" value={targetWeight} onChange={(e) => setTargetWeight(e.target.value)} required/>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="time-value">Timeframe</Label>
                                        <div className="flex gap-2">
                                            <Input id="time-value" type="number" placeholder="e.g., 8" value={timeValue} onChange={(e) => setTimeValue(e.target.value)} required/>
                                            <Select value={timeUnit} onValueChange={(v: TimeUnit) => setTimeUnit(v)}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="weeks">Weeks</SelectItem>
                                                    <SelectItem value="months">Months</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                                 {goalError && (
                                    <Alert variant="destructive">
                                      <AlertDescription>{goalError}</AlertDescription>
                                    </Alert>
                                )}
                                <div className="text-center">
                                    <Button type="submit">Calculate Goal Calories</Button>
                                </div>
                            </form>

                            {goalResults && !goalError && (
                                <div className="mt-6 p-4 bg-muted/50 rounded-lg text-center space-y-2">
                                    <p className="text-sm text-muted-foreground">To reach your goal, you need:</p>
                                    <p className="text-3xl font-bold text-primary">{goalResults.goalCalories} kcal/day</p>
                                    <p className="text-muted-foreground">
                                        This is an estimated weekly change of
                                        <strong className={activeGoal === 'lose' ? 'text-secondary' : 'text-destructive'}> {Math.abs(goalResults.weeklyChange)} kg</strong>.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <p className="text-xs text-muted-foreground text-center italic">
                    For general information only. Consult a healthcare provider for personalized advice.
                </p>
            </div>
          )}
        </Card>
      </main>
      <footer className="py-8 bg-background mt-8 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} MediVault. All rights reserved.</p>
            </div>
       </footer>
    </div>
  );
}
