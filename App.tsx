/**
 * 應用程式主入口
 * 小學三年級教育遊戲 App
 */

import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { AppInitializer } from './src/core/AppInitializer';
import { useGameStore } from './src/store/gameStore';
import MainMenu from './src/components/MainMenu';
import GameScreen from './src/components/GameScreen';
import ProgressScreen from './src/components/ProgressScreen';
import SettingsScreen from './src/components/SettingsScreen';
import LoginScreen from './src/components/LoginScreen';
import LevelSelectScreen from './src/components/LevelSelectScreen';
import LevelCompleteScreen from './src/components/LevelCompleteScreen';
import DailyChallengeScreen from './src/components/DailyChallengeScreen';
import WrongQuestionsScreen from './src/components/WrongQuestionsScreen';
import TeacherMenu from './src/components/TeacherMenu';
import TeacherStudentManagementScreen from './src/components/TeacherStudentManagementScreen';
import StudentAnswerDetailScreen from './src/components/StudentAnswerDetailScreen';
import WelcomeScreen from './src/components/WelcomeScreen';
import TeacherLoginScreen from './src/components/TeacherLoginScreen';
import TeacherCreateScreen from './src/components/TeacherCreateScreen';
import { Subject, GameResult, UserRole, Question, TeacherInfo } from './src/types';

type Screen = 'welcome' | 'login' | 'teacherLogin' | 'teacherCreate' | 'menu' | 'levelSelect' | 'game' | 'levelComplete' | 'progress' | 'settings' | 'dailyChallenge' | 'wrongQuestions' | 'teacherMenu' | 'teacherStudents' | 'studentDetail';

export default function App() {
  const [initialized, setInitialized] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [appInitializer, setAppInitializer] = useState<AppInitializer | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [selectedLevelNumber, setSelectedLevelNumber] = useState<number>(1);
  const [levelCompleteResult, setLevelCompleteResult] = useState<GameResult | null>(null);
  const [challengeQuestions, setChallengeQuestions] = useState<Question[]>([]);
  const [isChallengeMode, setIsChallengeMode] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  
  // 所有 Hooks 必须在早期返回之前调用
  const { setError, setIsLoading, setUserInfo, userName, userAvatar, userRole } = useGameStore();

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setIsLoading(true);
      const app = new AppInitializer();
      await app.initialize();
      setAppInitializer(app);
      setInitialized(true);
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to initialize app:', error);
      setError(`初始化失敗: ${error}`);
      Alert.alert('錯誤', `應用程式初始化失敗: ${error}`);
      setIsLoading(false);
    }
  };

  const handleStudentLogin = async (name: string, avatar: string) => {
    try {
      // 生成簡單的用戶ID（基於名字和時間戳）
      const userId = `user_${name}_${Date.now()}`;
      setUserInfo(name, avatar, userId, 'student');
      
      // 保存用户信息到数据库
      if (appInitializer) {
        const storage = appInitializer.getStorage();
        await storage.saveUserInfo({
          id: userId,
          name,
          avatar,
          role: 'student',
          createdAt: new Date(),
        });
      }
      
      setCurrentScreen('menu');
    } catch (error) {
      console.error('Failed to save user info:', error);
      Alert.alert('錯誤', '保存用戶信息失敗');
    }
  };

  const handleTeacherLogin = async (teacher: TeacherInfo) => {
    try {
      setUserInfo(teacher.name, teacher.avatar, teacher.id, 'teacher');
      setCurrentScreen('menu');
    } catch (error) {
      console.error('Failed to login teacher:', error);
      Alert.alert('錯誤', '登入失敗');
    }
  };

  // 早期返回必须在所有 Hooks 之后
  if (!initialized) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>正在初始化應用程式...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'welcome' && (
        <WelcomeScreen
          onStudentLogin={() => setCurrentScreen('login')}
          onTeacherLogin={() => setCurrentScreen('teacherLogin')}
        />
      )}
      {currentScreen === 'login' && (
        <LoginScreen 
          onLogin={handleStudentLogin}
          onBack={() => setCurrentScreen('welcome')}
        />
      )}
      {currentScreen === 'teacherLogin' && (
        <TeacherLoginScreen
          appInitializer={appInitializer!}
          onLogin={handleTeacherLogin}
          onBack={() => setCurrentScreen('welcome')}
          onCreateTeacher={() => setCurrentScreen('teacherCreate')}
        />
      )}
      {currentScreen === 'teacherCreate' && (
        <TeacherCreateScreen
          appInitializer={appInitializer!}
          onBack={() => setCurrentScreen('teacherLogin')}
          onCreated={() => {
            // 刷新教师列表
            setCurrentScreen('teacherLogin');
          }}
        />
      )}
      {currentScreen === 'menu' && (
        userRole === 'teacher' ? (
          <TeacherMenu
            userName={userName}
            userAvatar={userAvatar}
            onViewStudents={() => setCurrentScreen('teacherStudents')}
            onManageClasses={() => {
              // TODO: 实现班级管理
              Alert.alert('提示', '班级管理功能开发中');
            }}
            onViewAnalytics={() => {
              // TODO: 实现学习分析
              Alert.alert('提示', '学习分析功能开发中');
            }}
            onViewQuestionStats={() => {
              // TODO: 实现题目统计
              Alert.alert('提示', '题目统计功能开发中');
            }}
            onManageQuestions={() => {
              // TODO: 实现题目管理
              Alert.alert('提示', '题目管理功能开发中');
            }}
            onManageAssignments={() => {
              // TODO: 实现作业布置
              Alert.alert('提示', '作业布置功能开发中');
            }}
            onViewWrongQuestions={() => {
              // TODO: 实现错题分析
              Alert.alert('提示', '错题分析功能开发中');
            }}
          />
        ) : (
          <MainMenu
            userName={userName}
            userAvatar={userAvatar}
            onStartGame={(subject) => {
              setSelectedSubject(subject);
              setCurrentScreen('levelSelect');
            }}
            onViewProgress={() => setCurrentScreen('progress')}
            onOpenSettings={() => setCurrentScreen('settings')}
            onDailyChallenge={() => setCurrentScreen('dailyChallenge')}
            onReviewWrongQuestions={() => setCurrentScreen('wrongQuestions')}
          />
        )
      )}
      {currentScreen === 'teacherStudents' && (
        <TeacherStudentManagementScreen
          appInitializer={appInitializer!}
          onBack={() => setCurrentScreen('menu')}
          onViewStudentDetail={(studentId) => {
            setSelectedStudentId(studentId);
            setCurrentScreen('studentDetail');
          }}
        />
      )}
      {currentScreen === 'studentDetail' && (
        <StudentAnswerDetailScreen
          appInitializer={appInitializer!}
          studentId={selectedStudentId}
          onBack={() => setCurrentScreen('teacherStudents')}
        />
      )}
      {currentScreen === 'dailyChallenge' && (
        <DailyChallengeScreen
          appInitializer={appInitializer!}
          onBack={() => setCurrentScreen('menu')}
          onStartChallenge={(questions) => {
            setChallengeQuestions(questions);
            setIsChallengeMode(true);
            setSelectedSubject('數學'); // 挑戰模式不需要特定科目
            setSelectedTopic('挑戰');
            setSelectedLevelNumber(1);
            setCurrentScreen('game');
          }}
        />
      )}
      {currentScreen === 'wrongQuestions' && (
        <WrongQuestionsScreen
          appInitializer={appInitializer!}
          onBack={() => setCurrentScreen('menu')}
          onStartReview={(questions) => {
            setChallengeQuestions(questions);
            setIsChallengeMode(true);
            setSelectedSubject('數學');
            setSelectedTopic('錯題複習');
            setSelectedLevelNumber(1);
            setCurrentScreen('game');
          }}
        />
      )}
      {currentScreen === 'levelSelect' && selectedSubject && (
        <LevelSelectScreen
          appInitializer={appInitializer!}
          subject={selectedSubject}
          onSelectLevel={(topic, levelNumber) => {
            setSelectedTopic(topic);
            setSelectedLevelNumber(levelNumber);
            setCurrentScreen('game');
          }}
          onBack={() => setCurrentScreen('menu')}
        />
      )}
      {currentScreen === 'game' && selectedSubject && selectedTopic && (
        <GameScreen
          appInitializer={appInitializer!}
          subject={selectedSubject}
          topic={selectedTopic}
          levelNumber={selectedLevelNumber}
          onBack={() => setCurrentScreen('levelSelect')}
          onLevelComplete={(result) => {
            setLevelCompleteResult(result);
            setCurrentScreen('levelComplete');
          }}
        />
      )}
      {currentScreen === 'levelComplete' && levelCompleteResult && selectedSubject && selectedTopic && (
        <LevelCompleteScreen
          result={levelCompleteResult}
          levelNumber={selectedLevelNumber}
          levelName={`${selectedSubject} - ${selectedTopic} ${selectedLevelNumber}`}
          subject={selectedSubject}
          topic={selectedTopic}
          appInitializer={appInitializer!}
          onNextLevel={() => {
            // 自動進入下一關
            setSelectedLevelNumber(selectedLevelNumber + 1);
            setLevelCompleteResult(null);
            setCurrentScreen('game');
          }}
          onBackToLevels={() => {
            setLevelCompleteResult(null);
            setCurrentScreen('levelSelect');
          }}
        />
      )}
      {currentScreen === 'progress' && (
        <ProgressScreen
          appInitializer={appInitializer!}
          onBack={() => setCurrentScreen('menu')}
        />
      )}
      {currentScreen === 'settings' && (
        <SettingsScreen
          appInitializer={appInitializer!}
          onBack={() => setCurrentScreen('menu')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
});

