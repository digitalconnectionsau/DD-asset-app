/**
 * Kiosk Mode App - Debug Version with Error Logging
 */

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Alert,
  Platform,
  BackHandler,
} from 'react-native';

// Error Boundary to catch React errors
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error?: Error}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    console.error('🚨 React Error Boundary caught error:', error);
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('🚨 Component error details:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>App Error Detected</Text>
          <Text style={styles.errorText}>
            Error: {this.state.error?.message || 'Unknown error occurred'}
          </Text>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => this.setState({ hasError: false })}
          >
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}

function SimpleApp(): React.JSX.Element {
  const [initStatus, setInitStatus] = useState('Initializing...');
  const [appInfo, setAppInfo] = useState('');
  const [exitTapCount, setExitTapCount] = useState(0);
  const [uptime, setUptime] = useState(0);
  const [hiddenTapCount, setHiddenTapCount] = useState(0);
  const [lastHiddenTap, setLastHiddenTap] = useState(0);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        console.log('🚀 App starting...');
        setInitStatus('Starting app...');
        
        // Get device info
        const deviceInfo = `Platform: ${Platform.OS} ${Platform.Version}`;
        console.log('📱 Device info:', deviceInfo);
        setAppInfo(deviceInfo);
        
        // Test basic functionality
        console.log('✅ Testing basic React Native functions...');
        
        setInitStatus('App loaded successfully!');
        console.log('✅ App initialization complete');
        
      } catch (error) {
        console.error('❌ App initialization error:', error);
        setInitStatus(`Error: ${(error as Error).message || 'Unknown error'}`);
      }
    };

    initializeApp();

    // Track uptime for screen-on monitoring
    const startTime = Date.now();
    const uptimeInterval = setInterval(() => {
      setUptime(Math.floor((Date.now() - startTime) / 1000 / 60)); // minutes
    }, 60000); // Update every minute

    // Set up back handler - completely block back button in clean kiosk mode
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Always prevent back button in kiosk mode
      // Users must use the hidden exit area (bottom left, 4 taps)
      console.log('🚫 Back button blocked - use hidden exit method');
      return true; // Prevent default back behavior
    });

    return () => {
      backHandler.remove();
      clearInterval(uptimeInterval);
    };
  }, [exitTapCount]);

  const handleHiddenExit = () => {
    const now = Date.now();
    
    // Reset if taps are more than 2 seconds apart
    if (now - lastHiddenTap > 2000) {
      setHiddenTapCount(1);
    } else {
      setHiddenTapCount(prev => prev + 1);
    }
    
    setLastHiddenTap(now);
    
    // Minimize app after 4 quick taps
    if (hiddenTapCount >= 3) { // 3 + 1 = 4 taps
      console.log('🚪 Hidden exit activated - minimizing app');
      BackHandler.exitApp();
      setHiddenTapCount(0);
    }
  };

  // Legacy function - no longer used but keeping for compatibility
  const handleTitlePress = () => {
    console.log('Title pressed - no action in clean mode');
  };

  const testLogging = () => {
    try {
      console.log('🧪 Test button pressed at:', new Date().toISOString());
      Alert.alert('Success', 'Logging test successful!');
    } catch (error) {
      Alert.alert('Error', `Test failed: ${(error as Error).message || 'Unknown error'}`);
      console.error('❌ Test failed:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      <View style={styles.content}>
        {/* Main content area - completely clean */}
        <View style={styles.mainDisplay}>
          <Text style={styles.kioskTitle}>Restaurant Kiosk</Text>
          <Text style={styles.welcomeText}>Welcome! Your content goes here.</Text>
        </View>
        
        {/* Hidden exit area - bottom left corner */}
        <TouchableOpacity 
          style={styles.hiddenExitArea}
          onPress={handleHiddenExit}
          activeOpacity={1}
        >
          {/* Completely invisible - no content */}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#ecf0f1',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  debugText: {
    fontSize: 14,
    color: '#bdc3c7',
    marginBottom: 20,
    textAlign: 'center',
  },
  uptimeText: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  dangerButton: {
    backgroundColor: '#e74c3c',
    marginTop: 10,
  },
  exitButton: {
    backgroundColor: '#f39c12',
    marginTop: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e74c3c',
    padding: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  mainDisplay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kioskTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 24,
    color: '#bdc3c7',
    textAlign: 'center',
  },
  hiddenExitArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 100,
    height: 100,
    backgroundColor: 'transparent',
  },
});

// Main App with Error Boundary
function App(): React.JSX.Element {
  return (
    <ErrorBoundary>
      <SimpleApp />
    </ErrorBoundary>
  );
}

export default App;