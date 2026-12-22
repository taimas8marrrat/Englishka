package io.github.taimas8marrrat.englishka;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Intent;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.widget.Toast;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** What a WebView lacks compared with Chrome: phone voices, speech recognition, sharing, saving files. The page side is app/js/native.js. */
class Bridge {
  private final MainActivity app;
  private final TextToSpeech tts;
  private volatile boolean ttsReady = false;
  private SpeechRecognizer reco;

  Bridge(MainActivity a) {
    app = a;
    tts = new TextToSpeech(a, status -> {
      ttsReady = status == TextToSpeech.SUCCESS;
      if (ttsReady) send("voices", null);
    });
    tts.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
  }

  void toast(String s) { app.runOnUiThread(() -> Toast.makeText(app, s, Toast.LENGTH_LONG).show()); }
  private void send(String event, JSONObject data) {
    app.runOnUiThread(() -> app.web.evaluateJavascript("window.fromAndroid && fromAndroid(" + JSONObject.quote(event) + "," + (data == null ? "{}" : data.toString()) + ")", null));
  }
  private static JSONObject json(String k, Object v) { try { return new JSONObject().put(k, v); } catch (JSONException e) { return new JSONObject(); } }

  void quiet() { tts.stop(); }
  void close() { tts.shutdown(); if (reco != null) { reco.destroy(); reco = null; } }

  @JavascriptInterface public String version() {
    try { return app.getPackageManager().getPackageInfo(app.getPackageName(), 0).versionName; } catch (Exception e) { return ""; }
  }
  @JavascriptInterface public void bars(String top, String bottom, boolean light) { app.runOnUiThread(() -> app.bars(top, bottom, light)); }

  /* ---------- phone voice ---------- */
  @JavascriptInterface public String voices() {
    JSONArray out = new JSONArray();
    if (ttsReady) try {
      for (Voice v : tts.getVoices()) {
        if (!"en".equals(v.getLocale().getLanguage()) || v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
        out.put(new JSONObject().put("name", v.getName()).put("lang", v.getLocale().toLanguageTag()).put("local", !v.isNetworkConnectionRequired()));
      }
    } catch (Exception e) { /* some engines return null: no list, the default voice still speaks */ }
    return out.toString();
  }
  @JavascriptInterface public void speak(String text, String voice, String lang, float rate, float pitch) {
    if (!ttsReady) return;
    boolean set = false;
    try { for (Voice v : tts.getVoices()) if (v.getName().equals(voice)) { set = tts.setVoice(v) == TextToSpeech.SUCCESS; break; } } catch (Exception e) { /* same as above */ }
    if (!set) tts.setLanguage(Locale.forLanguageTag(lang));
    tts.setSpeechRate(rate); tts.setPitch(pitch);
    // the engine refuses very long texts, so they go in sentence by sentence
    int max = TextToSpeech.getMaxSpeechInputLength() - 1;
    if (text.length() <= max) { tts.speak(text, TextToSpeech.QUEUE_ADD, null, "u"); return; }
    StringBuilder part = new StringBuilder();
    for (String s : text.split("(?<=[.!?])\\s+")) {
      if (part.length() + s.length() + 1 > max) { tts.speak(part, TextToSpeech.QUEUE_ADD, null, "u"); part.setLength(0); }
      part.append(s, 0, Math.min(s.length(), max - 1)).append(' ');
    }
    tts.speak(part, TextToSpeech.QUEUE_ADD, null, "u");
  }
  @JavascriptInterface public void stopSpeaking() { tts.stop(); }

  /* ---------- speech recognition ---------- */
  @JavascriptInterface public boolean canRecognise() { return SpeechRecognizer.isRecognitionAvailable(app); }
  @JavascriptInterface public void recoStart(int id, String lang) {
    app.runOnUiThread(() -> app.withMic(ok -> {
      if (!ok) { recoError(id, "not-allowed"); return; }
      if (reco != null) reco.destroy();
      reco = SpeechRecognizer.createSpeechRecognizer(app);
      reco.setRecognitionListener(new Listener(id));
      reco.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
        .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
        .putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
        .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, app.getPackageName())
        .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true));
    }));
  }
  @JavascriptInterface public void recoStop() { app.runOnUiThread(() -> { if (reco != null) reco.stopListening(); }); }
  @JavascriptInterface public void recoAbort() { app.runOnUiThread(() -> { if (reco != null) { reco.destroy(); reco = null; } }); }

  private void recoError(int id, String code) {
    try { send("recoError", new JSONObject().put("id", id).put("error", code)); } catch (JSONException e) { /* constant keys */ }
  }
  private class Listener implements RecognitionListener {
    private final int id;
    Listener(int id) { this.id = id; }
    private void text(Bundle b, boolean last) {
      ArrayList<String> r = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
      try { send("recoText", new JSONObject().put("id", id).put("text", r == null || r.isEmpty() ? "" : r.get(0)).put("last", last)); } catch (JSONException e) { /* constant keys */ }
    }
    @Override public void onReadyForSpeech(Bundle b) { send("recoReady", json("id", id)); }
    @Override public void onPartialResults(Bundle b) { text(b, false); }
    @Override public void onResults(Bundle b) { text(b, true); }
    @Override public void onError(int e) {
      recoError(id, e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT ? "no-speech"
        : e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "not-allowed"
        : e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT ? "network" : "service");
    }
    @Override public void onBeginningOfSpeech() {}
    @Override public void onRmsChanged(float v) {}
    @Override public void onBufferReceived(byte[] b) {}
    @Override public void onEndOfSpeech() {}
    @Override public void onEvent(int t, Bundle b) {}
  }

  /* ---------- copy, share, save ---------- */
  @JavascriptInterface public void copy(String text) {
    app.runOnUiThread(() -> app.getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("Englishka", text)));
  }
  @JavascriptInterface public void shareText(String text) {
    share(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text));
  }
  @JavascriptInterface public boolean shareFile(String name, String type, String base64) {
    try {
      File dir = ShareProvider.dir(app), f = new File(dir, new File(name).getName());
      dir.mkdirs();
      File[] old = dir.listFiles();
      if (old != null) for (File o : old) o.delete();
      try (OutputStream out = new FileOutputStream(f)) { out.write(Base64.decode(base64, Base64.DEFAULT)); }
      Uri uri = new Uri.Builder().scheme("content").authority(app.getPackageName() + ".share").appendPath(f.getName()).build();
      Intent i = new Intent(Intent.ACTION_SEND).setType(type).putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
      i.setClipData(ClipData.newRawUri(null, uri));
      share(i);
      return true;
    } catch (IOException e) { return false; }
  }
  private void share(Intent i) { app.runOnUiThread(() -> app.startActivity(Intent.createChooser(i, null))); }

  /** Pictures go to the gallery, everything else to Downloads. Returns the folder and name, or "" when it failed. */
  @JavascriptInterface public String saveFile(String name, String type, String base64) {
    boolean pic = type.startsWith("image/");
    String dir = pic ? Environment.DIRECTORY_PICTURES + "/Englishka" : Environment.DIRECTORY_DOWNLOADS;
    ContentValues v = new ContentValues();
    v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
    v.put(MediaStore.MediaColumns.MIME_TYPE, type);
    v.put(MediaStore.MediaColumns.RELATIVE_PATH, dir);
    Uri uri = null;
    try {
      uri = app.getContentResolver().insert(pic ? MediaStore.Images.Media.EXTERNAL_CONTENT_URI : MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
      try (OutputStream out = app.getContentResolver().openOutputStream(uri)) { out.write(Base64.decode(base64, Base64.DEFAULT)); }
      return dir + "/" + name;
    } catch (Exception e) {
      if (uri != null) app.getContentResolver().delete(uri, null, null);
      return "";
    }
  }
  @JavascriptInterface public void note(String text) { toast(text); }
}
