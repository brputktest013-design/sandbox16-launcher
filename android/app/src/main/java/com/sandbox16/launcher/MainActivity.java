package com.sandbox16.launcher;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.KeyguardManager;
import android.app.role.RoleManager;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.provider.Settings;
import android.content.Intent;
import android.content.IntentFilter;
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
    private final Map<String, String> iconCache = new HashMap<>();
    private boolean wasPaused = false;
    private boolean cameFromHome = false;
    private boolean suppressLock = false;
    private long pausedAt = 0;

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
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Intent i = getPackageManager().getLaunchIntentForPackage(pkg);
                        if (i != null) {
                            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
                            startActivity(i);
                        }
                    } catch (Exception ignored) {
                    }
                }
            });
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
        if (web != null) {
            boolean longAway = wasPaused && pausedAt > 0 && (System.currentTimeMillis() - pausedAt) > 10000L;
            if (longAway && !cameFromHome && !suppressLock) {
                applyShowWhenLocked(true);
                web.evaluateJavascript("window.__lockLauncher&&window.__lockLauncher()", null);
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
