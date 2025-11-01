package com.digitalconnections.doomsdaytest

import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.os.PowerManager
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import android.util.Log

class MainActivity : ReactActivity() {

  private var wakeLock: PowerManager.WakeLock? = null

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "KioskApp"

  /**
   * Returns the instance of the [ReactActivityDelegate]. We use [DefaultReactActivityDelegate]
   * which allows you to enable New Architecture with a single boolean flags [fabricEnabled]
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    
    Log.d("KioskMode", "Starting kiosk app on Android ${Build.VERSION.RELEASE}")
    
    // Initialize wake lock for extended screen time (45+ minutes)
    initializeWakeLock()
    
    // Enable kiosk mode features
    enableKioskMode()
    
    // Start lock task mode for Android 15 kiosk support
    try {
      startLockTask()
      Log.d("KioskMode", "Lock task mode started successfully")
    } catch (e: Exception) {
      Log.w("KioskMode", "Lock task mode not available - use Android settings to enable", e)
    }
  }

  override fun onResume() {
    super.onResume()
    enableKioskMode()
    
    // Acquire wake lock to keep screen on for extended periods
    acquireWakeLock()
    
    // Continuously hide system UI elements with a slight delay
    window.decorView.postDelayed({
      enableKioskMode()
      hideAndroid15SystemElements()
    }, 100)
  }

  override fun onPause() {
    super.onPause()
    // Keep wake lock active even when paused - don't release it
    Log.d("KioskMode", "App paused but keeping screen alive")
  }

  override fun onDestroy() {
    super.onDestroy()
    releaseWakeLock()
  }

  override fun onWindowFocusChanged(hasFocus: Boolean) {
    super.onWindowFocusChanged(hasFocus)
    if (hasFocus) {
      enableKioskMode()
      hideAndroid15SystemElements()
      
      // Start continuous monitoring
      startSystemUIMonitor()
    }
  }

  private fun startSystemUIMonitor() {
    // Monitor and re-hide system UI elements every 2 seconds
    window.decorView.postDelayed({
      if (!isDestroyed && !isFinishing) {
        enableKioskMode()
        hideAndroid15SystemElements()
        // Ensure wake lock is still active
        if (wakeLock?.isHeld != true) {
          acquireWakeLock()
        }
        startSystemUIMonitor() // Recursive call
      }
    }, 2000)
  }

  private fun initializeWakeLock() {
    try {
      val powerManager = getSystemService(Context.POWER_SERVICE) as PowerManager
      wakeLock = powerManager.newWakeLock(
        PowerManager.SCREEN_BRIGHT_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP,
        "KioskApp::ScreenKeepAlive"
      )
      Log.d("KioskMode", "Wake lock initialized for extended screen time")
    } catch (e: Exception) {
      Log.e("KioskMode", "Failed to initialize wake lock", e)
    }
  }

  private fun acquireWakeLock() {
    try {
      wakeLock?.let { wl ->
        if (!wl.isHeld) {
          // Acquire wake lock for 3 hours (enough for multiple 30-minute games)
          wl.acquire(3 * 60 * 60 * 1000L) // 3 hours in milliseconds
          Log.d("KioskMode", "Wake lock acquired - screen will stay on for 3 hours")
        }
      }
    } catch (e: Exception) {
      Log.e("KioskMode", "Failed to acquire wake lock", e)
    }
  }

  private fun releaseWakeLock() {
    try {
      wakeLock?.let { wl ->
        if (wl.isHeld) {
          wl.release()
          Log.d("KioskMode", "Wake lock released")
        }
      }
    } catch (e: Exception) {
      Log.e("KioskMode", "Failed to release wake lock", e)
    }
  }

  private fun enableKioskMode() {
    try {
      // Use Android 15's modern window insets API
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        window.setDecorFitsSystemWindows(false)
        val controller = window.insetsController
        controller?.let {
          // Hide ALL system bars including navigation hints
          it.hide(
            WindowInsets.Type.statusBars() 
            or WindowInsets.Type.navigationBars()
            or WindowInsets.Type.systemGestures()
            or WindowInsets.Type.mandatorySystemGestures()
          )
          // Completely disable system UI - no transient bars
          it.systemBarsBehavior = WindowInsetsController.BEHAVIOR_DEFAULT
        }
      } else {
        // Fallback for older versions
        @Suppress("DEPRECATION")
        window.decorView.systemUiVisibility = (
          View.SYSTEM_UI_FLAG_LAYOUT_STABLE
          or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
          or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
          or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
          or View.SYSTEM_UI_FLAG_FULLSCREEN
          or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        )
      }

      // Enhanced window flags for maximum lockdown and screen keep-alive
      window.addFlags(
        WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
        or WindowManager.LayoutParams.FLAG_SECURE
        or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
        or WindowManager.LayoutParams.FLAG_FULLSCREEN
        or WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD
        or WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
        or WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
      )

      // Set screen brightness to maximum for visibility and prevent auto-dim
      val layoutParams = window.attributes
      layoutParams.screenBrightness = WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_FULL
      window.attributes = layoutParams

      // Hide system UI decorator elements specific to Android 15
      hideAndroid15SystemElements()

      Log.d("KioskMode", "Enhanced kiosk mode UI configured")

    } catch (e: Exception) {
      Log.e("KioskMode", "Error setting kiosk mode", e)
    }
  }

  private fun hideAndroid15SystemElements() {
    try {
      // Hide navigation bar pill/indicator
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
        window.decorView.post {
          val rootView = window.decorView.rootView
          rootView?.let { root ->
            // Find and hide navigation bar indicator
            val navBarId = resources.getIdentifier("navigationBarBackground", "id", "android")
            if (navBarId != 0) {
              root.findViewById<View>(navBarId)?.visibility = View.GONE
            }
            
            // Hide gesture navigation pill
            val pillId = resources.getIdentifier("navigation_bar_item_pill", "id", "android")
            if (pillId != 0) {
              root.findViewById<View>(pillId)?.visibility = View.GONE
            }
          }
        }
      }

      // Disable system UI tuner access (three dots menu)
      try {
        val statusBarManager = getSystemService("statusbar")
        val statusBarClass = Class.forName("android.app.StatusBarManager")
        
        // Disable status bar expansion and settings access
        val disableMethod = statusBarClass.getMethod("disable", Int::class.javaPrimitiveType)
        val disable2Method = statusBarClass.getMethod("disable2", Int::class.javaPrimitiveType)
        
        // Constants for disabling specific UI elements
        val DISABLE_EXPAND = 0x00010000
        val DISABLE_NOTIFICATION_ICONS = 0x00020000
        val DISABLE_SYSTEM_INFO = 0x00100000
        
        val DISABLE2_SYSTEM_ICONS = 0x00000004
        val DISABLE2_QUICK_SETTINGS = 0x00000001
        
        disableMethod.invoke(statusBarManager, 
          DISABLE_EXPAND or DISABLE_NOTIFICATION_ICONS or DISABLE_SYSTEM_INFO)
        disable2Method.invoke(statusBarManager, 
          DISABLE2_SYSTEM_ICONS or DISABLE2_QUICK_SETTINGS)
          
        Log.d("KioskMode", "System UI elements disabled")
      } catch (e: Exception) {
        Log.w("KioskMode", "Could not disable system UI elements", e)
      }

    } catch (e: Exception) {
      Log.w("KioskMode", "Error hiding Android 15 system elements", e)
    }
  }

  // Override back button
  override fun onBackPressed() {
    // Ignore back button in kiosk mode
    Log.d("KioskMode", "Back button blocked")
  }

  // Prevent leaving the app
  override fun onUserLeaveHint() {
    super.onUserLeaveHint()
    Log.d("KioskMode", "User tried to leave app")
  }
}
