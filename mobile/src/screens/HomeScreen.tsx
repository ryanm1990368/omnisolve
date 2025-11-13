import React, { useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@types/index';
import { fetchUserData } from '@store/slices/userSlice';
import { fetchCognitiveScore } from '@store/slices/analyticsSlice';
import { fetchDailyChallenge } from '@store/slices/exercisesSlice';

// Components
import Header from '@components/common/Header';
import StreakWidget from '@components/common/StreakWidget';
import CognitiveScoreCircle from '@components/analytics/CognitiveScoreCircle';
import DailyChallengeCard from '@components/exercises/DailyChallengeCard';
import QuickExercisesCarousel from '@components/exercises/QuickExercisesCarousel';
import InsightsSection from '@components/analytics/InsightsSection';
import LifestyleSummary from '@components/lifestyle/LifestyleSummary';
import LoadingSpinner from '@components/common/LoadingSpinner';

const HomeScreen: React.FC = () => {
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = React.useState(false);

  const { profile } = useSelector((state: RootState) => state.user);
  const { cognitiveScore } = useSelector((state: RootState) => state.analytics);
  const { loading } = useSelector((state: RootState) => state.ui);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      await Promise.all([
        dispatch(fetchUserData()),
        dispatch(fetchCognitiveScore()),
        dispatch(fetchDailyChallenge()),
      ]);
    } catch (error) {
      console.error('Failed to load initial data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadInitialData();
    setRefreshing(false);
  };

  if (loading && !profile) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <Header
        title="NeuroFit"
        showNotifications
        showProfile
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2196F3"
          />
        }
      >
        {/* Streak Widget */}
        <StreakWidget style={styles.section} />

        {/* Cognitive Score */}
        <CognitiveScoreCircle
          score={cognitiveScore?.overallScore}
          percentile={cognitiveScore?.overallPercentile}
          style={styles.section}
        />

        {/* Daily Challenge */}
        <DailyChallengeCard style={styles.section} />

        {/* Quick Exercises */}
        <QuickExercisesCarousel style={styles.section} />

        {/* Insights */}
        <InsightsSection style={styles.section} />

        {/* Lifestyle Summary */}
        <LifestyleSummary style={styles.section} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  section: {
    marginTop: 16,
    marginHorizontal: 16,
  },
});

export default HomeScreen;
