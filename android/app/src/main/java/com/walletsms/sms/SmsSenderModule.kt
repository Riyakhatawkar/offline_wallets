package com.walletsms.sms

import android.app.PendingIntent
import android.content.Intent
import android.telephony.SmsManager
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class SmsSenderModule(private val reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName() = "SmsSenderModule"

  @ReactMethod
  fun send(phone: String, message: String, requestId: String) {
    val sentIntent = Intent("com.wallet.SMS_SENT").apply { putExtra("requestId", requestId) }
    val deliveredIntent = Intent("com.wallet.SMS_DELIVERED").apply { putExtra("requestId", requestId) }
    val sentPI = PendingIntent.getBroadcast(reactContext, requestId.hashCode(), sentIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    val deliveredPI = PendingIntent.getBroadcast(reactContext, requestId.hashCode(), deliveredIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    val sms = SmsManager.getDefault()
    if (message.length > 160) {
      val parts = sms.divideMessage(message)
      val sent = ArrayList<PendingIntent>()
      val delivered = ArrayList<PendingIntent>()
      for (i in 0 until parts.size) {
        sent.add(sentPI)
        delivered.add(deliveredPI)
      }
      sms.sendMultipartTextMessage(phone, null, parts, sent, delivered)
    } else {
      sms.sendTextMessage(phone, null, message, sentPI, deliveredPI)
    }
  }
}
