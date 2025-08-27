package com.walletsms.sms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class BootReceiver: BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    // TODO: reschedule retries with WorkManager
  }
}
