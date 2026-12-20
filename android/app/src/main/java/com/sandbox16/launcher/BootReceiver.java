package com.sandbox16.launcher;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/** Запускает службу экрана блокировки после перезагрузки телефона или обновления приложения. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent intent) {
        try {
            if (LockService.isEnabled(c)) {
                Intent s = new Intent(c, LockService.class);
                if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(s);
                else c.startService(s);
            }
        } catch (Exception ignored) {
        }
    }
}
