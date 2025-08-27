package com.walletsms.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.facebook.react.ReactApplication
import com.facebook.react.bridge.Arguments
import com.facebook.react.modules.core.DeviceEventManagerModule

class SmsSentReceiver: BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val requestId = intent.getStringExtra("requestId") ?: ""
    val app = context.applicationContext as ReactApplication
    val reactContext = app.reactNativeHost.reactInstanceManager.currentReactContext
    reactContext?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)?.emit("WALLET_SMS_SENT", Arguments.createMap().apply {
      putString("requestId", requestId)
      putString("status", if (resultCode == android.app.Activity.RESULT_OK) "SENT" else "ERROR")
      putInt("errorCode", resultCode)
    })
  }
}
