package io.github.taimas8marrrat.englishka;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.res.AssetFileDescriptor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.JsResult;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** Shows the site's app/ folder, packed into the APK as assets/app, at a fixed https address so that storage and the microphone work. */
public class MainActivity extends Activity {
  // never change this address: the saved progress belongs to it
  static final String HOST = "englishka.app.invalid", HOME = "https://" + HOST + "/app/index.html";
  private static final int PICK_FILE = 1, ASK_MIC = 2;

  WebView web;
  private Bridge bridge;
  private ValueCallback<Uri[]> picked;
  private java.util.function.Consumer<Boolean> micAnswer;

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    web = new WebView(this);
    web.setBackgroundColor(Color.TRANSPARENT);
    setContentView(web);
    if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    bridge = new Bridge(this);
    web.addJavascriptInterface(bridge, "AndroidApp");
    web.setWebViewClient(new Client());
    web.setWebChromeClient(new Chrome());
    if (oldWebView()) {
      new AlertDialog.Builder(this).setMessage("Обнови «Android System WebView» и Chrome в Google Play, потом открой Englishka снова.\n\nUpdate Android System WebView and Chrome in Google Play, then open Englishka again.")
        .setPositiveButton(android.R.string.ok, (d, w) -> finish()).setOnCancelListener(d -> finish()).show();
      return;
    }
    web.loadUrl(HOME);
  }

  /** The page's code needs Chromium 88+; phones update this part through Google Play. */
  private static boolean oldWebView() {
    PackageInfo p = WebView.getCurrentWebViewPackage();
    try { return p != null && Integer.parseInt(p.versionName.split("\\.")[0]) < 88; } catch (RuntimeException e) { return false; }
  }

  @Override protected void onStart() { super.onStart(); web.onResume(); }
  @Override protected void onStop() { bridge.quiet(); web.onPause(); super.onStop(); }
  @Override protected void onDestroy() { bridge.close(); web.destroy(); super.onDestroy(); }

  /** The page decides what "back" means on its current screen; on the main screen the app is just minimised. */
  @Override public void onBackPressed() {
    web.evaluateJavascript("!!(window.appBack && window.appBack())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
  }

  void withMic(java.util.function.Consumer<Boolean> then) {
    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { then.accept(true); return; }
    if (micAnswer != null) micAnswer.accept(false);
    micAnswer = then;
    requestPermissions(new String[] { Manifest.permission.RECORD_AUDIO }, ASK_MIC);
  }

  @Override public void onRequestPermissionsResult(int code, String[] names, int[] results) {
    if (code != ASK_MIC || micAnswer == null) return;
    java.util.function.Consumer<Boolean> then = micAnswer; micAnswer = null;
    then.accept(results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED);
  }

  @Override protected void onActivityResult(int code, int result, Intent data) {
    if (code != PICK_FILE || picked == null) return;
    picked.onReceiveValue(result == RESULT_OK && data != null && data.getData() != null ? new Uri[] { data.getData() } : null);
    picked = null;
  }

  private static final Map<String, String> TYPES = new HashMap<>();
  static {
    TYPES.put("html", "text/html"); TYPES.put("js", "text/javascript"); TYPES.put("css", "text/css"); TYPES.put("json", "application/json");
    TYPES.put("webmanifest", "application/manifest+json"); TYPES.put("png", "image/png"); TYPES.put("svg", "image/svg+xml"); TYPES.put("mp3", "audio/mpeg"); TYPES.put("txt", "text/plain");
  }

  private WebResourceResponse asset(WebResourceRequest req) {
    String path = String.valueOf(req.getUrl().getPath()).substring(1);
    String type = TYPES.get(path.substring(path.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT));
    Map<String, String> head = new HashMap<>();
    head.put("Cache-Control", "no-cache");
    try {
      if (type == null || !path.startsWith("app/")) throw new IOException(path);
      if (type.startsWith("audio/")) {
        // The whole stream is returned even for a range: WebView itself skips to the first requested byte
        AssetFileDescriptor fd = getAssets().openFd(path);
        long size = fd.getLength(), from = 0, to = size - 1;
        head.put("Accept-Ranges", "bytes");
        String range = req.getRequestHeaders().get("Range");
        if (range != null && range.matches("bytes=\\d+-\\d*")) {
          String[] p = range.substring(6).split("-");
          from = Long.parseLong(p[0]);
          if (p.length > 1) to = Math.min(to, Long.parseLong(p[1]));
          if (from <= to) {
            head.put("Content-Range", "bytes " + from + "-" + to + "/" + size);
            return new WebResourceResponse(type, null, 206, "Partial Content", head, fd.createInputStream());
          }
        }
        return new WebResourceResponse(type, null, 200, "OK", head, fd.createInputStream());
      }
      InputStream in = getAssets().open(path);
      return new WebResourceResponse(type, type.startsWith("image/") ? null : "utf-8", 200, "OK", head, in);
    } catch (IOException e) {
      return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", head, new ByteArrayInputStream(new byte[0]));
    }
  }

  private class Client extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
      return HOST.equals(req.getUrl().getHost()) ? asset(req) : null;
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
      Uri u = req.getUrl();
      if (HOST.equals(u.getHost())) return false;
      if ("https".equals(u.getScheme()) || "http".equals(u.getScheme()) || "mailto".equals(u.getScheme())) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { bridge.toast(u.toString()); }
      }
      return true;
    }
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
  }

  private class Chrome extends WebChromeClient {
    @Override public boolean onJsAlert(WebView v, String url, String msg, JsResult r) {
      new AlertDialog.Builder(MainActivity.this).setMessage(msg).setPositiveButton(android.R.string.ok, null).setOnDismissListener(d -> r.confirm()).show();
      return true;
    }
    @Override public boolean onJsConfirm(WebView v, String url, String msg, JsResult r) {
      new AlertDialog.Builder(MainActivity.this).setMessage(msg)
        .setPositiveButton(android.R.string.ok, (d, w) -> r.confirm()).setNegativeButton(android.R.string.cancel, (d, w) -> r.cancel()).setOnCancelListener(d -> r.cancel()).show();
      return true;
    }
    @Override public void onPermissionRequest(PermissionRequest req) {
      boolean mine = HOST.equals(req.getOrigin().getHost());
      for (String r : req.getResources()) {
        if (mine && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) {
          withMic(ok -> { if (ok) req.grant(new String[] { PermissionRequest.RESOURCE_AUDIO_CAPTURE }); else req.deny(); });
          return;
        }
      }
      req.deny();
    }
    @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
      if (picked != null) picked.onReceiveValue(null);
      picked = cb;
      // any type: many phones do not know the type of .json files and would show them greyed out
      Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
      try { startActivityForResult(i, PICK_FILE); } catch (ActivityNotFoundException e) { picked = null; return false; }
      return true;
    }
  }

  /** Colours of the system bars follow the page's theme. */
  void bars(String top, String bottom, boolean lightBottom) {
    getWindow().setStatusBarColor(Color.parseColor(top));
    getWindow().setNavigationBarColor(Color.parseColor(bottom));
    getWindow().getDecorView().setSystemUiVisibility(lightBottom ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0);
    getWindow().getDecorView().setBackgroundColor(Color.parseColor(bottom));
  }
}
