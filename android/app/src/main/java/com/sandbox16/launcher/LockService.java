package com.sandbox16.launcher;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.os.IBinder;
import android.provider.Settings;

/** Служба экрана блокировки лаунчера: при включении экрана поднимает экран блокировки Sandbox16 поверх системного. */
public class LockService extends Service {
    public static final String PREFS = "sandbox16";
    public static final String KEY_LOCK = "lock_service";
    private BroadcastReceiver screenReceiver;

    public static boolean isEnabled(Context c) {
        try {
            return c.getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean(KEY_LOCK, false);
        } catch (Exception e) {
            return false;
        }
    }

    public static void setEnabled(Context c, boolean on) {
        try {
            c.getSharedPreferences(PREFS, MODE_PRIVATE).edit().putBoolean(KEY_LOCK, on).apply();
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (Build.VERSION.SDK_INT >= 26) {
                NotificationChannel ch = new NotificationChannel("lock", "Экран блокировки", NotificationManager.IMPORTANCE_LOW);
                ch.setDescription("Служба экрана блокировки Sandbox16");
                ch.setShowBadge(false);
                nm.createNotificationChannel(ch);
            }
            Intent open = new Intent(this, MainActivity.class);
            open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= 23) piFlags |= PendingIntent.FLAG_IMMUTABLE;
            PendingIntent pi = PendingIntent.getActivity(this, 0, open, piFlags);
            Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, "lock") : new Notification.Builder(this);
            b.setContentTitle("Sandbox 16").setContentText("Экран блокировки лаунчера активен").setSmallIcon(android.R.drawable.ic_lock_lock).setOngoing(true).setContentIntent(pi);
            startForeground(16, b.build());
        } catch (Exception ignored) {
        }
        screenReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (intent == null) return;
                if (Intent.ACTION_SCREEN_ON.equals(intent.getAction())) {
                    if (!isEnabled(LockService.this)) return;
                    if (Build.VERSION.SDK_INT >= 23 && !Settings.canDrawOverlays(LockService.this)) return;
                    try {
                        Intent i = new Intent(LockService.this, MainActivity.class);
                        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                        i.putExtra("show_lock", true);
                        startActivity(i);
                    } catch (Exception ignored) {
                    }
                }
            }
        };
        IntentFilter f = new IntentFilter();
        f.addAction(Intent.ACTION_SCREEN_ON);
        try {
            registerReceiver(screenReceiver, f);
        } catch (Exception ignored) {
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (!isEnabled(this)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        try {
            if (screenReceiver != null) unregisterReceiver(screenReceiver);
        } catch (Exception ignored) {
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
