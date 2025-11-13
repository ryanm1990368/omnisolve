# NeuroFit - UI/UX Flow Documentation

## Design Principles

1. **Simplicity First**: Minimize cognitive load with clean, intuitive interfaces
2. **Immediate Feedback**: Provide instant visual/haptic feedback for all actions
3. **Progressive Disclosure**: Show advanced features only when needed
4. **Accessibility**: WCAG 2.1 AA compliance, screen reader support
5. **Delight**: Smooth animations, satisfying interactions, celebration moments
6. **Data Transparency**: Always show why recommendations are made

## Color Psychology

- **Primary (Blue)**: Trust, focus, cognitive performance - #2196F3
- **Secondary (Purple)**: Creativity, mental wellness - #9C27B0
- **Success (Green)**: Achievement, growth - #4CAF50
- **Warning (Orange)**: Attention needed - #FF9800
- **Error (Red)**: Alerts, critical info - #F44336
- **Neutral (Gray)**: Background, secondary info - #757575

## User Flows

### 1. Onboarding Flow

```
Splash Screen (2s)
    ↓
Welcome Screen
    ↓
[New User] → Registration
    ↓
    Personal Info (name, age, gender)
    ↓
    Goals Selection
    ↓
    Baseline Assessment (3 mini exercises)
    ↓
    Notification Permissions
    ↓
    Complete!

[Existing User] → Login
    ↓
    Email/Password or OAuth
    ↓
    Biometric Setup (optional)
    ↓
    Home Dashboard
```

### 2. Home Dashboard Flow

```
Home Dashboard
├── Daily Streak Widget (top)
├── Cognitive Score Circle (center)
├── Today's Challenge Card
├── Quick Exercise Carousel
├── Recent Insights (2-3 cards)
└── Lifestyle Summary Strip (bottom tabs)

Interactions:
- Tap Streak → Streak Details
- Tap Score → Analytics Dashboard
- Tap Challenge → Challenge Detail
- Tap Exercise → Exercise Detail
- Tap Insight → Insight Detail
- Pull to Refresh → Sync data
```

### 3. Exercise Flow

```
Exercises Tab
    ↓
Category Selection (Memory, Attention, etc.)
    ↓
Exercise List (filtered by category)
    ↓
Exercise Detail
    ├── Description
    ├── Difficulty Preview
    ├── Best Score
    ├── Play Button
    └── History
    ↓
[Play Button] → Pre-Game Instructions
    ↓
    Quick Tutorial (first time only)
    ↓
    Countdown (3, 2, 1)
    ↓
    GAME IN PROGRESS
    ├── Live Score
    ├── Timer
    ├── Progress Bar
    └── Pause Button
    ↓
    Game Complete
    ↓
Results Screen
    ├── Score Animation
    ├── Performance Breakdown
    ├── Comparison to Previous
    ├── Points Earned
    ├── Achievements Unlocked
    └── Actions
        ├── Play Again
        ├── Try Different Exercise
        └── View Analytics
```

### 4. Lifestyle Tracking Flow

```
Lifestyle Tab
    ↓
Overview Dashboard
├── Sleep Card (last night summary)
├── Nutrition Card (today's logs)
├── Activity Card (this week)
└── Stress Card (current level)

[Tap Any Card] → Detailed View
    ↓
Sleep Tracking:
    - Calendar view
    - Add new sleep record
    - Sleep quality trends
    - Insights

Nutrition Tracking:
    - Meal log list
    - Add meal (camera/search/manual)
    - Brain health scores
    - Nutrient breakdown

Activity Tracking:
    - Activity log
    - Add activity
    - Weekly summary
    - Integration with wearables

Stress Management:
    - Mood check-in
    - Guided meditation library
    - Breathing exercises
    - Journal entries
```

### 5. Analytics Flow

```
Analytics Tab
    ↓
Dashboard
├── Overall Cognitive Score (large)
├── Category Breakdown Chart
├── Performance Trends Graph (30 days)
├── Percentile Rankings
└── Active Goals Progress

Interactions:
- Tap Score → Detailed Score Breakdown
- Tap Category → Category-Specific Analytics
- Tap Trend → Historical Data View
- Tap Goal → Goal Management

Detailed Analytics:
    ├── Score History (line chart)
    ├── Session Distribution (bar chart)
    ├── Best Performances
    ├── Improvement Rate
    ├── Correlation Insights
    └── Export Data
```

### 6. Profile & Settings Flow

```
Profile Tab
    ↓
Profile Overview
├── User Info Card
├── Subscription Status
├── Total Points & Level
├── Achievements Summary
└── Menu Items
    ├── Settings
    ├── Achievements
    ├── Goals
    ├── Subscription
    ├── Help & Support
    └── Logout

Settings:
├── Account Settings
├── Preferences (theme, sound, haptics)
├── Notifications
├── Privacy & Data
├── Connected Apps
└── About

Achievements:
├── Achievement Categories
├── Progress Bars
├── Locked/Unlocked States
├── Sharing Options
└── Points Summary
```

## Screen Components Structure

### Home Screen
```
<HomeScreen>
  <Header>
    <Logo />
    <NotificationBell />
  </Header>
  <ScrollView>
    <StreakWidget />
    <CognitiveScoreCircle />
    <DailyChallengeCard />
    <QuickExercisesCarousel />
    <InsightsSection />
    <LifestyleSummary />
  </ScrollView>
  <BottomNavigation />
</HomeScreen>
```

### Exercise Detail Screen
```
<ExerciseDetailScreen>
  <Header backButton title={exerciseName} />
  <ScrollView>
    <ExerciseThumbnail />
    <ExerciseDescription />
    <DifficultyIndicator />
    <StatsOverview>
      <BestScore />
      <AverageScore />
      <TimesPlayed />
    </StatsOverview>
    <RecentSessionsList />
  </ScrollView>
  <FloatingActionButton onPress={startExercise}>
    Play
  </FloatingActionButton>
</ExerciseDetailScreen>
```

### Exercise Gameplay Screen
```
<ExerciseGameplayScreen>
  <StatusBar hidden />
  <SafeArea>
    <GameHeader>
      <PauseButton />
      <Timer />
      <Score />
    </GameHeader>

    <GameCanvas>
      {/* Game-specific UI */}
    </GameCanvas>

    <GameFooter>
      <ProgressBar />
      <LiveFeedback />
    </GameFooter>
  </SafeArea>
</ExerciseGameplayScreen>
```

### Results Screen
```
<ResultsScreen>
  <Confetti /> {/* If high score */}
  <ScoreAnimation value={score} />
  <PerformanceBreakdown>
    <Metric label="Accuracy" value={accuracy} />
    <Metric label="Speed" value={speed} />
    <Metric label="Consistency" value={consistency} />
  </PerformanceBreakdown>

  <Comparison>
    <PreviousBest />
    <Improvement />
  </Comparison>

  <AchievementsUnlocked />

  <ActionButtons>
    <Button>Play Again</Button>
    <Button variant="outline">View Analytics</Button>
  </ActionButtons>
</ResultsScreen>
```

### Analytics Dashboard Screen
```
<AnalyticsDashboardScreen>
  <Header title="Analytics" />
  <ScrollView>
    <TimeRangeSelector /> {/* 7d, 30d, 90d, All */}

    <OverallScoreCard>
      <CircularProgress value={score} />
      <PercentileRankings />
    </OverallScoreCard>

    <CategoryBreakdown>
      <CategoryBar category="Memory" score={85} />
      <CategoryBar category="Attention" score={78} />
      <CategoryBar category="Problem Solving" score={92} />
      <CategoryBar category="Processing Speed" score={81} />
    </CategoryBreakdown>

    <TrendsChart data={trendsData} />

    <InsightsSection />

    <GoalsProgress />
  </ScrollView>
</AnalyticsDashboardScreen>
```

### Lifestyle Overview Screen
```
<LifestyleOverviewScreen>
  <Header title="Lifestyle" />
  <ScrollView>
    <WeeklySummary>
      <SleepScore />
      <NutritionScore />
      <ActivityScore />
      <StressScore />
    </WeeklySummary>

    <SleepCard>
      <LastNightSummary />
      <WeeklyTrend />
      <ActionButton>Log Sleep</ActionButton>
    </SleepCard>

    <NutritionCard>
      <TodaysMeals />
      <BrainHealthScore />
      <ActionButton>Log Meal</ActionButton>
    </NutritionCard>

    <ActivityCard>
      <ThisWeekActivity />
      <ActionButton>Log Activity</ActionButton>
    </ActivityCard>

    <StressCard>
      <CurrentMood />
      <ActionButton>Meditate</ActionButton>
    </StressCard>
  </ScrollView>
</LifestyleOverviewScreen>
```

## Interaction Patterns

### Gestures
- **Swipe Left/Right**: Navigate between exercises, tabs
- **Pull Down**: Refresh data
- **Long Press**: Show contextual menu, delete items
- **Pinch**: Zoom charts (analytics)
- **Double Tap**: Quick action (e.g., favorite exercise)

### Animations
- **Page Transitions**: Slide (300ms, easeInOut)
- **Modal Appearance**: Scale + Fade (250ms)
- **List Items**: Stagger (50ms delay each)
- **Score Updates**: Count-up animation (1000ms)
- **Achievement Unlock**: Scale bounce + confetti
- **Button Press**: Scale down (0.95) + haptic

### Feedback
- **Haptic**: Light tap for buttons, medium for achievements, heavy for errors
- **Sound**: Success chime, error beep, achievement fanfare (optional)
- **Visual**: Loading spinners, progress bars, checkmarks, error shakes

## Accessibility Features

1. **Screen Reader Support**: All elements labeled
2. **Font Scaling**: Support dynamic text sizes
3. **High Contrast Mode**: Alternative color schemes
4. **Voice Control**: Critical actions voice-enabled
5. **Reduced Motion**: Respect system preferences
6. **Color Blind Friendly**: Don't rely solely on color
7. **Touch Targets**: Minimum 44x44pt
8. **Focus Indicators**: Clear keyboard navigation

## Responsive Design

### Breakpoints
- Small Phone: < 375px width
- Standard Phone: 375-414px
- Large Phone: > 414px
- Tablet: > 768px

### Adaptations
- Tablet: Two-column layouts where appropriate
- Large phones: Increased content per screen
- Small phones: Simplified navigation, larger text

## Loading States

1. **Initial Load**: Skeleton screens matching content structure
2. **Data Fetching**: Shimmer effect on cards
3. **Image Loading**: Blur-up placeholder technique
4. **Exercise Loading**: Progress bar with tips
5. **Offline Mode**: Clear indicator with cached data

## Error States

1. **No Internet**: Friendly message with retry button
2. **Failed Request**: Specific error message + action
3. **Empty States**: Helpful illustration + CTA
4. **Form Errors**: Inline validation with clear messaging
5. **Crash Recovery**: Graceful degradation, error reporting

## Success States

1. **Data Saved**: Checkmark animation + confirmation
2. **Achievement Unlocked**: Full-screen celebration
3. **Goal Completed**: Confetti + share prompt
4. **High Score**: Special effects + leaderboard update
5. **Streak Milestone**: Badge animation + encouragement

## Notification Design

### Types
1. **Exercise Reminder**: "Ready to boost your brain?"
2. **Streak Alert**: "Don't break your 7-day streak!"
3. **Achievement**: "You unlocked Memory Master!"
4. **Insight**: "Your sleep affects your scores"
5. **Challenge**: "Today's challenge is live!"

### Timing
- Morning (9 AM): Daily challenge
- Afternoon (2 PM): Exercise reminder
- Evening (7 PM): Lifestyle logging reminder
- Never during quiet hours

## Progressive Onboarding

1. **First Launch**: Core features only
2. **Week 1**: Introduce achievements
3. **Week 2**: Show analytics depth
4. **Week 3**: Suggest lifestyle tracking
5. **Week 4**: Introduce social features
6. **Ongoing**: Contextual tips as needed

## Dark Mode Considerations

- All screens have dark mode variants
- Pure black (#000000) backgrounds for OLED
- Reduced contrast for less eye strain
- Charts use dark-optimized colors
- Images have dark mode overlays if needed
