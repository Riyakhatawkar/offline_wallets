package com.walletsms.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.provider.Telephony
import com.facebook.react.ReactApplication
import com.facebook.react.bridge.Arguments
import com.facebook.react.modules.core.DeviceEventManagerModule

class SmsIncomingReceiver: BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val app = context.applicationContext as ReactApplication
    val reactContext = app.reactNativeHost.reactInstanceManager.currentReactContext
    if (intent.action == Telephony.Sms.Intents.SMS_RECEIVED_ACTION) {
      val bundle: Bundle? = intent.extras
      if (bundle != null) {
        val pdus = bundle["pdus"] as Array<*>?
        if (pdus != null) {
          val msgs = Telephony.Sms.Intents.getMessagesFromIntent(intent)
          val body = StringBuilder()
          for (msg in msgs) { body.append(msg.messageBody) }
          val raw = body.toString()
          if (raw.startsWith("WLT1|TX|")) {
            reactContext?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)?.emit("WALLET_SMS_INCOMING", Arguments.createMap().apply {
              putString("raw", raw)
            })
          }
        }
      }
    }
  }
}
