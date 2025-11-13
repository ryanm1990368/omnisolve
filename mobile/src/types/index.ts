// NeuroFit Mobile App - Type Definitions

// ============================================================================
// USER TYPES
// ============================================================================

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  gender?: string;
  profileImageUrl?: string;
  preferences: UserPreferences;
  privacySettings: PrivacySettings;
  notificationSettings: NotificationSettings;
  subscriptionTier: 'free' | 'premium' | 'family';
  subscriptionExpiry?: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  difficultyPreference: 'adaptive' | 'easy' | 'medium' | 'hard';
  reminderTime?: string;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}

export interface PrivacySettings {
  dataSharing: boolean;
  anonymousLeaderboards: boolean;
  profileVisibility: 'private' | 'friends' | 'public';
}

export interface NotificationSettings {
  exerciseReminders: boolean;
  achievementAlerts: boolean;
  insightNotifications: boolean;
  socialUpdates: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
}

// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// ============================================================================
// EXERCISE TYPES
// ============================================================================

export type ExerciseCategory =
  | 'memory'
  | 'attention'
  | 'problem_solving'
  | 'processing_speed';

export interface Exercise {
  id: string;
  name: string;
  description: string;
  category: ExerciseCategory;
  subcategory?: string;
  difficultyBase: number;
  instructions: ExerciseInstructions;
  configuration: ExerciseConfiguration;
  thumbnailUrl?: string;
  scoreFormula: string;
  maxScore: number;
  timeLimit?: number;
  tags: string[];
  isActive: boolean;
}

export interface ExerciseInstructions {
  overview: string;
  steps: string[];
  tips?: string[];
}

export interface ExerciseConfiguration {
  type: string;
  parameters: Record<string, any>;
  assets?: ExerciseAsset[];
}

export interface ExerciseAsset {
  type: 'image' | 'sound' | 'animation';
  url: string;
  metadata?: Record<string, any>;
}

export interface ExerciseSession {
  id: string;
  userId: string;
  exerciseId: string;
  score: number;
  accuracy?: number;
  reactionTime?: number;
  completionTime?: number;
  difficulty: number;
  gameplayData: GameplayData;
  interrupted: boolean;
  startedAt: string;
  completedAt?: string;
}

export interface GameplayData {
  moves: GameMove[];
  events: GameEvent[];
  finalState: Record<string, any>;
}

export interface GameMove {
  timestamp: number;
  action: string;
  data: Record<string, any>;
}

export interface GameEvent {
  type: string;
  timestamp: number;
  data: Record<string, any>;
}

// ============================================================================
// COGNITIVE SCORE TYPES
// ============================================================================

export interface CognitiveScore {
  id: string;
  userId: string;
  overallScore: number;
  memoryScore: number;
  attentionScore: number;
  problemSolvingScore: number;
  processingSpeedScore: number;
  overallPercentile?: number;
  ageGroupPercentile?: number;
  sessionsConsidered: number;
  calculatedAt: string;
  validUntil: string;
}

export interface ScoreTrend {
  category: ExerciseCategory | 'overall';
  dataPoints: ScoreDataPoint[];
  trend: 'improving' | 'stable' | 'declining';
  changePercentage: number;
}

export interface ScoreDataPoint {
  date: string;
  score: number;
}

// ============================================================================
// LIFESTYLE TYPES
// ============================================================================

export interface SleepRecord {
  id: string;
  userId: string;
  bedTime: string;
  wakeTime: string;
  durationMinutes: number;
  qualityScore: number;
  deepSleepMinutes?: number;
  remSleepMinutes?: number;
  lightSleepMinutes?: number;
  awakeMinutes?: number;
  notes?: string;
  interruptions?: number;
  createdAt: string;
}

export interface NutritionLog {
  id: string;
  userId: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  timestamp: string;
  foods: FoodItem[];
  brainHealthScore?: number;
  omega3mg?: number;
  antioxidants?: number;
  vitamins?: Record<string, number>;
  calories?: number;
  notes?: string;
  createdAt: string;
}

export interface FoodItem {
  name: string;
  quantity: string;
  brainHealthRating?: number;
  nutrients?: Record<string, number>;
}

export interface ActivityRecord {
  id: string;
  userId: string;
  activityType: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  intensity: 'low' | 'moderate' | 'high';
  heartRateAvg?: number;
  caloriesBurned?: number;
  distance?: number;
  notes?: string;
  createdAt: string;
}

export interface StressRecord {
  id: string;
  userId: string;
  timestamp: string;
  stressLevel: number;
  moodScore: number;
  meditationMinutes: number;
  breathingExercises: number;
  journaling: boolean;
  triggers: string[];
  notes?: string;
  createdAt: string;
}

// ============================================================================
// GAMIFICATION TYPES
// ============================================================================

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: 'exercise' | 'streak' | 'lifestyle' | 'social';
  iconUrl?: string;
  requirements: AchievementRequirements;
  points: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  isActive: boolean;
}

export interface AchievementRequirements {
  type: string;
  conditions: Record<string, any>;
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  achievement: Achievement;
  progress: number;
  earned: boolean;
  earnedAt?: string;
  createdAt: string;
}

export interface Streak {
  id: string;
  userId: string;
  type: string;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate?: string;
  updatedAt: string;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: 'cognitive' | 'lifestyle' | 'custom';
  targetType: 'score_improvement' | 'frequency' | 'duration';
  targetValue: number;
  currentValue: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'abandoned';
  completedAt?: string;
  updatedAt: string;
}

// ============================================================================
// INSIGHT TYPES
// ============================================================================

export interface Insight {
  id: string;
  userId: string;
  type: 'trend' | 'recommendation' | 'milestone' | 'alert';
  category: 'cognitive' | 'sleep' | 'nutrition' | 'exercise' | 'stress';
  title: string;
  message: string;
  dataPoints: Record<string, any>;
  confidence: number;
  actionable: boolean;
  actionItems?: ActionItem[];
  isRead: boolean;
  isDismissed: boolean;
  generatedAt: string;
  expiresAt?: string;
}

export interface ActionItem {
  title: string;
  description: string;
  type: 'exercise' | 'lifestyle' | 'external';
  action: string;
  metadata?: Record<string, any>;
}

// ============================================================================
// NAVIGATION TYPES
// ============================================================================

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Main: undefined;
  OnboardingFlow: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Exercises: undefined;
  Lifestyle: undefined;
  Analytics: undefined;
  Profile: undefined;
};

export type ExercisesStackParamList = {
  ExercisesList: undefined;
  ExerciseDetail: { exerciseId: string };
  ExercisePlay: { exerciseId: string; difficulty?: number };
  ExerciseResults: { sessionId: string };
};

export type LifestyleStackParamList = {
  LifestyleOverview: undefined;
  SleepTracking: undefined;
  NutritionTracking: undefined;
  ActivityTracking: undefined;
  StressManagement: undefined;
};

export type AnalyticsStackParamList = {
  AnalyticsDashboard: undefined;
  DetailedStats: { category: ExerciseCategory | 'overall' };
  GoalManagement: undefined;
  Insights: undefined;
};

export type ProfileStackParamList = {
  ProfileOverview: undefined;
  Settings: undefined;
  Achievements: undefined;
  Subscription: undefined;
  HelpSupport: undefined;
};

// ============================================================================
// API TYPES
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ResponseMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface ResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================================================
// REDUX STATE TYPES
// ============================================================================

export interface RootState {
  auth: AuthState;
  user: UserState;
  exercises: ExercisesState;
  lifestyle: LifestyleState;
  analytics: AnalyticsState;
  gamification: GamificationState;
  ui: UIState;
}

export interface AuthState {
  isAuthenticated: boolean;
  token?: string;
  refreshToken?: string;
  loading: boolean;
  error?: string;
}

export interface UserState {
  profile?: User;
  loading: boolean;
  error?: string;
}

export interface ExercisesState {
  exercises: Exercise[];
  currentSession?: ExerciseSession;
  recentSessions: ExerciseSession[];
  loading: boolean;
  error?: string;
}

export interface LifestyleState {
  sleepRecords: SleepRecord[];
  nutritionLogs: NutritionLog[];
  activityRecords: ActivityRecord[];
  stressRecords: StressRecord[];
  loading: boolean;
  error?: string;
}

export interface AnalyticsState {
  cognitiveScore?: CognitiveScore;
  trends: ScoreTrend[];
  insights: Insight[];
  loading: boolean;
  error?: string;
}

export interface GamificationState {
  achievements: UserAchievement[];
  streaks: Streak[];
  goals: Goal[];
  totalPoints: number;
  level: number;
  loading: boolean;
  error?: string;
}

export interface UIState {
  theme: 'light' | 'dark';
  loading: boolean;
  notification?: Notification;
}

export interface Notification {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type AsyncStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface AsyncState<T> {
  data?: T;
  status: AsyncStatus;
  error?: string;
}
