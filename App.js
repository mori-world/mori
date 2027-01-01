import { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';

import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';

import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { theme } from './src/constants/theme';

import MoriHeader from './src/components/MoriHeader';
import EntryPage from './src/screens/auth/EntryPage';
import AccountCreationScreen from './src/screens/auth/AccountCreationScreen';
import AuthScreen from './src/screens/auth/AuthScreen';
import TabNavigator from './src/navigation/TabNavigator';
import BookDetailsScreen from './src/screens/search/BookDetailsScreen';
import HomeScreen from './src/screens/home/HomeScreen';
import MysteryMatchQuizScreen from './src/screens/home/MysteryMatchQuizScreen';

import { Provider } from 'react-redux';
import store from './src/store/store';
import LibraryLoader from './src/components/LibraryLoader';

import { UserProvider, useUser } from './src/context/UserContext';

import {
  useFonts,
  RobotoMono_400Regular,
  RobotoMono_500Medium,
  RobotoMono_700Bold,
} from '@expo-google-fonts/roboto-mono';

import {
  RubikDirt_400Regular,
} from '@expo-google-fonts/rubik-dirt';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <UserProvider>
          <AppContent />
        </UserProvider>
      </Provider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const { user, userData, loading } = useUser();
  const navigationRef = useNavigationContainerRef();

  const [headerColor, setHeaderColor] = useState(
    theme.home.background
  );

  const [showHeader, setShowHeader] = useState(false);

  // Display the entry page when the app launches
  const [showEntryPage, setShowEntryPage] = useState(true);

  const finishEntryPage = useCallback(() => {
    setShowEntryPage(false);
  }, []);

  const [fontsLoaded] = useFonts({
    RobotoMono_400Regular,
    RobotoMono_500Medium,
    RobotoMono_700Bold,
    RubikDirt_400Regular,
  });

  // Change header colour based on the active screen
  const updateHeaderColor = () => {
    const route = navigationRef.getCurrentRoute();

    if (!route) return;

    // Hide header on authentication screens
    setShowHeader(
      route.name !== 'Auth' &&
      route.name !== 'AccountCreation'
    );

    switch (route.name) {
      case 'Home':
      case 'HomeMain':
        setHeaderColor(theme.home.background);
        break;

      case 'Search':
      case 'SearchScreen':
        setHeaderColor(theme.search.background);
        break;

      case 'BookDetails':
      case 'BookDetailsScreen':
        setHeaderColor(theme.details.background);
        break;

      case 'Shelf': {
        const shelfType = route.params?.shelfType;

        setHeaderColor(
          theme.shelves[shelfType]?.background ||
          theme.shelves.all.background
        );
        break;
      }

      case 'MysteryMatchScreen':
        setHeaderColor(theme.mystery.background);
        break;

      case 'MysteryMatchQuizScreen':
        setHeaderColor(theme.mystery.quizBackground);
        break;

      case 'ProfileMain':
        setHeaderColor(theme.profile.background);
        break;

      case 'EditProfileScreen':
        setHeaderColor(theme.profile.editBackground);
        break;

      default:
        setHeaderColor('#F8F2EE');
    }
  };

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#572D35" />
      </View>
    );
  }

  return (
    <>
      <LibraryLoader />

      {showEntryPage ? (
        <EntryPage onFinish={finishEntryPage} />
      ) : (
        <NavigationContainer
          ref={navigationRef}
          onReady={updateHeaderColor}
          onStateChange={updateHeaderColor}
        >
          <SafeAreaView
            style={[
              styles.safeArea,
              {
                backgroundColor: user && showHeader
                  ? headerColor
                  : 'transparent',
              },
            ]}
            edges={user && showHeader
              ? ['top', 'left', 'right']
              : ['left', 'right']}
          >
            <StatusBar style="auto" />

            {user && showHeader && (
              <View
                style={[
                  styles.headerWrapper,
                  { backgroundColor: headerColor },
                ]}
              >
                <MoriHeader />
              </View>
            )}

            <Stack.Navigator
              screenOptions={{ headerShown: false }}
            >
              {user && userData ? (
                <>
                  <Stack.Screen
                    name="Main"
                    component={TabNavigator}
                  />

                  <Stack.Screen
                    name="BookDetails"
                    component={BookDetailsScreen}
                  />

                  <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                  />

                  <Stack.Screen
                    name="MysteryMatchQuizScreen"
                    component={MysteryMatchQuizScreen}
                  />
                </>
              ) : (
                <>
                  <Stack.Screen
                    name="Auth"
                    component={AuthScreen}
                  />

                  <Stack.Screen
                    name="AccountCreation"
                    component={AccountCreationScreen}
                  />
                </>
              )}
            </Stack.Navigator>
          </SafeAreaView>
        </NavigationContainer>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  headerWrapper: {
    width: '100%',
    paddingTop: 10,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F2EE',
  },
});