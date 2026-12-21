package com.sandbox16.launcher;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.ActivityOptions;
import android.app.KeyguardManager;
import android.app.role.RoleManager;
import android.app.ActivityManager;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.provider.Settings;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.os.Environment;
import android.os.StatFs;
import android.text.format.DateFormat;
import android.util.DisplayMetrics;
import java.util.Locale;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class MainActivity extends Activity {
    private WebView web;
    private ValueCallback<Uri[]> filePathCallback;
    private static final int FILE_REQ = 1001;
    private static final int HOME_REQ = 1002;
    private static final int OVERLAY_REQ = 1003;
    private static final String PREFS = "sandbox16";
    private final Map<String, String> iconCache = new HashMap<>();
    private boolean wasPaused = false;
    private boolean cameFromHome = false;
    private boolean suppressLock = false;
    private long pausedAt = 0;

    private int animSpd() {
        try {
            return getSharedPreferences(PREFS, MODE_PRIVATE).getInt("anim_spd", 100);
        } catch (Exception e) {
            return 100;
        }
    }

    private boolean animOn() {
        try {
            return getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean("anim_on", true);
        } catch (Exception e) {
            return true;
        }
    }

    private int animStyle() {
        try {
            return getSharedPreferences(PREFS, MODE_PRIVATE).getInt("anim_style", 4);
        } catch (Exception e) {
            return 4;
        }
    }

    private void saveAnimPrefs(int spd, boolean on, int style, int spring) {
        try {
            getSharedPreferences(PREFS, MODE_PRIVATE).edit()
                    .putInt("anim_spd", spd).putBoolean("anim_on", on)
                    .putInt("anim_style", style).putInt("anim_spring", spring).apply();
        } catch (Exception ignored) {
        }
    }

    private String animStyleKey(int style) {
        if (style == 4) return "mat";
        if (style == 0) return "spring";
        if (style == 1) return "fade";
        if (style == 2) return "up";
        return "none";
    }

    private String animSpeedKey(int spd) {
        if (spd >= 140) return "fast";
        if (spd <= 75) return "slow";
        return "normal";
    }

    private int resId(String name, String type) {
        try {
            return getResources().getIdentifier(name, type, getPackageName());
        } catch (Exception e) {
            return 0;
        }
    }

    private int homeOutRes(int style, int spd) {
        int r = resId("ln_home_out_" + animStyleKey(style) + "_" + animSpeedKey(spd), "anim");
        return r != 0 ? r : R.anim.ln_home_out_mat_normal;
    }

    /** Скорость и стиль анимаций из настроек лаунчера — для собственного окна лаунчера (возврат на стол из любого приложения). */
    private void applyAnimPrefsToWindow() {
        try {
            int res;
            int style = animStyle();
            if (!animOn() || style == 3) res = resId("LnWinOff", "style");
            else res = resId("LnWin_" + animStyleKey(style) + "_" + animSpeedKey(animSpd()), "style");
            if (res == 0) res = resId("LnWin_mat_normal", "style");
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            if (lp.windowAnimations != res) {
                lp.windowAnimations = res;
                getWindow().setAttributes(lp);
            }
        } catch (Exception ignored) {
        }
    }

    private boolean isDefaultHomeInternal() {
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                RoleManager rm = (RoleManager) getSystemService(ROLE_SERVICE);
                if (rm != null) return rm.isRoleHeld(RoleManager.ROLE_HOME);
            }
        } catch (Exception ignored) {
        }
        try {
            Intent home = new Intent(Intent.ACTION_MAIN);
            home.addCategory(Intent.CATEGORY_HOME);
            ResolveInfo ri = getPackageManager().resolveActivity(home, PackageManager.MATCH_DEFAULT_ONLY);
            return ri != null && ri.activityInfo != null && getPackageName().equals(ri.activityInfo.packageName);
        } catch (Exception e) {
            return false;
        }
    }

    private int batteryValue() {
        try {
            Intent b = registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
            if (b == null) return 100;
            int level = b.getIntExtra("level", -1);
            int scale = b.getIntExtra("scale", 100);
            if (level < 0 || scale <= 0) return 100;
            return Math.max(0, Math.min(100, Math.round(level * 100f / scale)));
        } catch (Exception e) {
            return 100;
        }
    }

    /** Все данные устройства для раздела «Устройство» в настройках лаунчера. */
    private String deviceInfoJson() {
        JSONObject o = new JSONObject();
        try {
            o.put("mfr", Build.MANUFACTURER);
            o.put("model", Build.MODEL);
            o.put("device", Build.DEVICE);
            o.put("android", Build.VERSION.RELEASE);
            o.put("sdk", Build.VERSION.SDK_INT);
            DisplayMetrics dm = getResources().getDisplayMetrics();
            o.put("w", dm.widthPixels);
            o.put("h", dm.heightPixels);
            o.put("dpw", Math.round(dm.widthPixels / dm.density));
            o.put("dph", Math.round(dm.heightPixels / dm.density));
            o.put("density", Math.round(dm.density * 160));
            o.put("densityX", dm.density);
            Configuration cfg = getResources().getConfiguration();
            boolean dark = (cfg.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
            o.put("dark", dark);
            o.put("fontScale", cfg.fontScale);
            float as = 1f;
            try {
                as = Settings.Global.getFloat(getContentResolver(), Settings.Global.ANIMATOR_DURATION_SCALE, 1f);
            } catch (Exception ignored) {
            }
            o.put("animScale", as);
            o.put("locale", Locale.getDefault().getLanguage() + "-" + Locale.getDefault().getCountry());
            o.put("is24", DateFormat.is24HourFormat(MainActivity.this));
            try {
                ActivityManager am = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
                ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
                am.getMemoryInfo(mi);
                o.put("ramTotal", mi.totalMem / 1048576L);
                o.put("ramAvail", mi.availMem / 1048576L);
            } catch (Exception ignored) {
            }
            try {
                StatFs sf = new StatFs(Environment.getDataDirectory().getPath());
                o.put("storTotal", sf.getTotalBytes());
                o.put("storFree", sf.getAvailableBytes());
            } catch (Exception ignored) {
            }
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                o.put("ver", pi.versionName + " (" + pi.versionCode + ")");
            } catch (Exception ignored) {
            }
            o.put("home", isDefaultHomeInternal());
            o.put("battery", batteryValue());
        } catch (Exception ignored) {
        }
        return o.toString();
    }

    private boolean sysAnimGranted() {
        try {
            return checkSelfPermission(android.Manifest.permission.WRITE_SECURE_SETTINGS) == PackageManager.PERMISSION_GRANTED;
        } catch (Exception e) {
            return false;
        }
    }

    /** Системные анимации Android для всех приложений на устройстве (нужно разрешение WRITE_SECURE_SETTINGS через ADB или root). */
    private boolean applySystemAnimInternal(int spd, boolean anim, boolean enable) {
        try {
            SharedPreferences sp = getSharedPreferences(PREFS, MODE_PRIVATE);
            android.content.ContentResolver cr = getContentResolver();
            if (!enable) {
                if (sp.getBoolean("sysanim_applied", false)) {
                    Settings.Global.putFloat(cr, Settings.Global.WINDOW_ANIMATION_SCALE, sp.getFloat("sysanim_orig_win", 1f));
                    Settings.Global.putFloat(cr, Settings.Global.TRANSITION_ANIMATION_SCALE, sp.getFloat("sysanim_orig_trans", 1f));
                    Settings.Global.putFloat(cr, Settings.Global.ANIMATOR_DURATION_SCALE, sp.getFloat("sysanim_orig_dur", 1f));
                    sp.edit().putBoolean("sysanim_applied", false).apply();
                }
                return true;
            }
            if (!sysAnimGranted()) return false;
            if (!sp.getBoolean("sysanim_applied", false)) {
                float ow = Settings.Global.getFloat(cr, Settings.Global.WINDOW_ANIMATION_SCALE, 1f);
                float ot = Settings.Global.getFloat(cr, Settings.Global.TRANSITION_ANIMATION_SCALE, 1f);
                float od = Settings.Global.getFloat(cr, Settings.Global.ANIMATOR_DURATION_SCALE, 1f);
                sp.edit().putFloat("sysanim_orig_win", ow).putFloat("sysanim_orig_trans", ot)
                        .putFloat("sysanim_orig_dur", od).putBoolean("sysanim_applied", true).apply();
            }
            float sc = anim ? Math.max(0.25f, Math.min(3f, 100f / Math.max(30, spd))) : 0f;
            Settings.Global.putFloat(cr, Settings.Global.WINDOW_ANIMATION_SCALE, sc);
            Settings.Global.putFloat(cr, Settings.Global.TRANSITION_ANIMATION_SCALE, sc);
            Settings.Global.putFloat(cr, Settings.Global.ANIMATOR_DURATION_SCALE, sc);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    private int openAnimRes(int style, int spd) {
        boolean fast = spd >= 140, slow = spd <= 75;
        if (style == 0) return fast ? R.anim.ln_open_spring_fast : (slow ? R.anim.ln_open_spring_slow : R.anim.ln_open_spring_normal);
        if (style == 1) return fast ? R.anim.ln_open_fade_fast : (slow ? R.anim.ln_open_fade_slow : R.anim.ln_open_fade_normal);
        if (style == 2) return fast ? R.anim.ln_open_up_fast : (slow ? R.anim.ln_open_up_slow : R.anim.ln_open_up_normal);
        return R.anim.ln_none;
    }

    /** Запуск приложения Android с анимацией из настроек лаунчера (Material, пружина, затухание, снизу, без). */
    private void launchApp(final String pkg, final int x, final int y, final int w, final int h,
                           final int spd, final boolean anim, final int style) {
        try {
            Intent i = getPackageManager().getLaunchIntentForPackage(pkg);
            if (i == null) return;
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
            boolean on = anim && style != 3;
            if (!on) {
                startActivity(i);
                overridePendingTransition(R.anim.ln_none, R.anim.ln_none);
                return;
            }
            if (style == 4) {
                ActivityOptions o;
                if (x >= 0 && w > 0) o = ActivityOptions.makeClipRevealAnimation(web, x, y, w, h);
                else o = ActivityOptions.makeScaleUpAnimation(web, 0, 0, Math.max(1, web.getWidth()), Math.max(1, web.getHeight()));
                startActivity(i, o.toBundle());
                return;
            }
            int res = openAnimRes(style, spd);
            int outRes = homeOutRes(style, spd);
            startActivity(i);
            overridePendingTransition(res, outRes);
        } catch (Exception ignored) {
        }
    }

    private void applyShowWhenLocked(boolean on) {
        try {
            if (Build.VERSION.SDK_INT >= 27) {
                setShowWhenLocked(on);
                setTurnScreenOn(on);
            } else {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);
            }
        } catch (Exception ignored) {
        }
    }

    private void startLockServiceIfNeeded() {
        try {
            if (!LockService.isEnabled(this)) return;
            if (Build.VERSION.SDK_INT >= 23 && !Settings.canDrawOverlays(this)) return;
            Intent s = new Intent(this, LockService.class);
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(s);
            else startService(s);
        } catch (Exception ignored) {
        }
    }

    /** Мост между лаунчером и Android: список приложений, значки, запуск, заряд. */
    private class Bridge {
        @JavascriptInterface
        public String apps() {
            JSONArray arr = new JSONArray();
            try {
                Intent main = new Intent(Intent.ACTION_MAIN, null);
                main.addCategory(Intent.CATEGORY_LAUNCHER);
                List<ResolveInfo> list = getPackageManager().queryIntentActivities(main, 0);
                Set<String> seen = new HashSet<>();
                List<ResolveInfo> filtered = new ArrayList<>();
                for (ResolveInfo ri : list) {
                    if (ri.activityInfo == null) continue;
                    String pkg = ri.activityInfo.packageName;
                    if (pkg.equals(getPackageName())) continue;
                    if (!seen.add(pkg)) continue;
                    filtered.add(ri);
                }
                Collections.sort(filtered, new Comparator<ResolveInfo>() {
                    @Override
                    public int compare(ResolveInfo a, ResolveInfo b) {
                        CharSequence la = a.loadLabel(getPackageManager());
                        CharSequence lb = b.loadLabel(getPackageManager());
                        return String.valueOf(la).compareToIgnoreCase(String.valueOf(lb));
                    }
                });
                for (ResolveInfo ri : filtered) {
                    JSONObject o = new JSONObject();
                    o.put("n", String.valueOf(ri.loadLabel(getPackageManager())));
                    o.put("p", ri.activityInfo.packageName);
                    arr.put(o);
                }
            } catch (Exception ignored) {
            }
            return arr.toString();
        }

        @JavascriptInterface
        public String icon(String pkg) {
            synchronized (iconCache) {
                String c = iconCache.get(pkg);
                if (c != null) return c;
            }
            String uri = "";
            try {
                Drawable d = getPackageManager().getApplicationIcon(pkg);
                int size = 144;
                Bitmap bmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
                Canvas canvas = new Canvas(bmp);
                d.setBounds(0, 0, size, size);
                d.draw(canvas);
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                bmp.compress(Bitmap.CompressFormat.PNG, 100, out);
                uri = "data:image/png;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
                bmp.recycle();
            } catch (Exception ignored) {
            }
            synchronized (iconCache) {
                iconCache.put(pkg, uri);
            }
            return uri;
        }

        @JavascriptInterface
        public void launch(final String pkg) {
            final int spd = animSpd();
            final boolean on = animOn();
            final int style = animStyle();
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    launchApp(pkg, -1, -1, -1, -1, spd, on, style);
                }
            });
        }

        @JavascriptInterface
        public void launchAnimated(final String pkg, final int x, final int y, final int w, final int h,
                                   final int spd, final boolean anim, final int style, final int spring) {
            saveAnimPrefs(spd, anim, style, spring);
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyAnimPrefsToWindow();
                    launchApp(pkg, x, y, w, h, spd, anim, style);
                }
            });
        }

        @JavascriptInterface
        public boolean hasSystemAnimPermission() {
            return sysAnimGranted();
        }

        @JavascriptInterface
        public boolean applySystemAnim(final int spd, final boolean anim, final boolean enable) {
            return applySystemAnimInternal(spd, anim, enable);
        }

        @JavascriptInterface
        public void openDeveloperSettings() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    suppressLock = true;
                    try {
                        startActivity(new Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS));
                    } catch (Exception e) {
                        try {
                            startActivity(new Intent(Settings.ACTION_SETTINGS));
                        } catch (Exception ignored) {
                        }
                    }
                }
            });
        }

        @JavascriptInterface
        public void setAnimPrefs(final int spd, final boolean anim, final int style, final int spring) {
            saveAnimPrefs(spd, anim, style, spring);
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyAnimPrefsToWindow();
                }
            });
        }

        @JavascriptInterface
        public String deviceInfo() {
            return deviceInfoJson();
        }

        @JavascriptInterface
        public String version() {
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                return pi.versionName + " (" + pi.versionCode + ")";
            } catch (Exception e) {
                return "1.0";
            }
        }

        @JavascriptInterface
        public void openUpdates() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    suppressLock = true;
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://github.com/brputktest013-design/sandbox16-launcher/releases/tag/apk-latest")));
                    } catch (Exception ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public boolean hasOverlay() {
            try {
                return Build.VERSION.SDK_INT < 23 || Settings.canDrawOverlays(MainActivity.this);
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean lockServiceOn() {
            return LockService.isEnabled(MainActivity.this);
        }

        @JavascriptInterface
        public void setLockService(final boolean on) {
            LockService.setEnabled(MainActivity.this, on);
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (!on) {
                        try {
                            stopService(new Intent(MainActivity.this, LockService.class));
                        } catch (Exception ignored) {
                        }
                        return;
                    }
                    if (Build.VERSION.SDK_INT >= 23 && !Settings.canDrawOverlays(MainActivity.this)) {
                        suppressLock = true;
                        try {
                            startActivityForResult(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName())), OVERLAY_REQ);
                        } catch (Exception ignored) {
                        }
                        return;
                    }
                    startLockServiceIfNeeded();
                }
            });
        }

        @JavascriptInterface
        public void requestOverlay() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    suppressLock = true;
                    try {
                        startActivityForResult(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName())), OVERLAY_REQ);
                    } catch (Exception ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public void openLockScreenSettings() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    suppressLock = true;
                    try {
                        startActivity(new Intent(Settings.ACTION_SECURITY_SETTINGS));
                    } catch (Exception e) {
                        try {
                            startActivity(new Intent(Settings.ACTION_SETTINGS));
                        } catch (Exception ignored) {
                        }
                    }
                }
            });
        }

        @JavascriptInterface
        public void onLocked() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyShowWhenLocked(true);
                }
            });
        }

        @JavascriptInterface
        public void onUnlocked() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyShowWhenLocked(false);
                    try {
                        KeyguardManager km = (KeyguardManager) getSystemService(KEYGUARD_SERVICE);
                        if (km != null && km.isKeyguardLocked()) km.requestDismissKeyguard(MainActivity.this, null);
                    } catch (Exception ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public boolean isDefaultHome() {
            return isDefaultHomeInternal();
        }

        @JavascriptInterface
        public void openDefaultHomeSettings() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (Build.VERSION.SDK_INT >= 29) {
                            RoleManager rm = (RoleManager) getSystemService(ROLE_SERVICE);
                            if (rm != null && !rm.isRoleHeld(RoleManager.ROLE_HOME)) {
                                suppressLock = true;
                                Intent req = rm.createRequestRoleIntent(RoleManager.ROLE_HOME);
                                startActivityForResult(req, HOME_REQ);
                                return;
                            }
                        }
                    } catch (Exception ignored) {
                    }
                    suppressLock = true;
                    try {
                        startActivity(new Intent(Settings.ACTION_HOME_SETTINGS));
                    } catch (Exception e) {
                        try {
                            startActivity(new Intent(Settings.ACTION_SETTINGS));
                        } catch (Exception ignored) {
                        }
                    }
                }
            });
        }

        @JavascriptInterface
        public int battery() {
            return batteryValue();
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Window w = getWindow();
        w.addFlags(WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS);
        w.setStatusBarColor(android.graphics.Color.TRANSPARENT);
        w.setNavigationBarColor(android.graphics.Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 28) {
            w.getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        }
        View decor = w.getDecorView();
        decor.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);

        FrameLayout root = new FrameLayout(this);
        web = new WebView(this);
        web.setBackgroundColor(android.graphics.Color.BLACK);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setTextZoom(100);
        if (Build.VERSION.SDK_INT >= 26) s.setSafeBrowsingEnabled(false);

        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = cb;
                suppressLock = true;
                try {
                    startActivityForResult(params.createIntent(), FILE_REQ);
                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }
        });
        web.loadUrl("file:///android_asset/index.html");
        applyAnimPrefsToWindow();
        Intent startIntent = getIntent();
        if (startIntent != null && startIntent.getBooleanExtra("show_lock", false)) {
            applyShowWhenLocked(true);
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        boolean showLock = intent != null && intent.getBooleanExtra("show_lock", false);
        if (showLock) {
            cameFromHome = false;
            suppressLock = true;
            applyShowWhenLocked(true);
            if (web != null) {
                web.evaluateJavascript("window.__lockLauncher&&window.__lockLauncher()", null);
            }
            return;
        }
        cameFromHome = true;
        if (web != null) {
            web.evaluateJavascript("window.onHome&&window.onHome()", null);
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        wasPaused = true;
        pausedAt = System.currentTimeMillis();
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyAnimPrefsToWindow();
        if (web != null) {
            boolean longAway = wasPaused && pausedAt > 0 && (System.currentTimeMillis() - pausedAt) > 10000L;
            if (longAway && !cameFromHome && !suppressLock) {
                applyShowWhenLocked(true);
                web.evaluateJavascript("window.__lockLauncher&&window.__lockLauncher()", null);
            }
            if (wasPaused && !suppressLock && !cameFromHome) {
                web.evaluateJavascript("window.__onReturnHome&&window.__onReturnHome()", null);
            }
            web.evaluateJavascript("window.__refreshDefault&&window.__refreshDefault()", null);
            web.evaluateJavascript("window.__refreshLockService&&window.__refreshLockService()", null);
        }
        wasPaused = false;
        cameFromHome = false;
        suppressLock = false;
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == OVERLAY_REQ) {
            suppressLock = true;
            startLockServiceIfNeeded();
            if (web != null) web.evaluateJavascript("window.__refreshLockService&&window.__refreshLockService()", null);
            return;
        }
        if (requestCode == HOME_REQ) {
            suppressLock = true;
            if (web != null) web.evaluateJavascript("window.__refreshDefault&&window.__refreshDefault()", null);
            return;
        }
        if (requestCode == FILE_REQ) {
            suppressLock = true;
            if (filePathCallback != null) {
                Uri[] res = null;
                if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                    res = new Uri[]{ data.getData() };
                }
                filePathCallback.onReceiveValue(res);
                filePathCallback = null;
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        if (web != null) {
            web.evaluateJavascript("window.__adaptDevice&&window.__adaptDevice()", null);
        }
    }

    @Override
    public void onBackPressed() {
        if (web != null) {
            web.evaluateJavascript("(function(){try{if(window.onBack){window.onBack();return true;}}catch(e){}return false;})()", new ValueCallback<String>() {
                @Override
                public void onReceiveValue(String value) {
                    if (!"true".equals(value)) moveTaskToBack(true);
                }
            });
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
