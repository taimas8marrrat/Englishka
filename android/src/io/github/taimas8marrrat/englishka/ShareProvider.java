package io.github.taimas8marrrat.englishka;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Read-only access to files in cache/share, by plain name. */
public class ShareProvider extends ContentProvider {
  static File dir(android.content.Context c) { return new File(c.getCacheDir(), "share"); }

  private File file(Uri uri) throws FileNotFoundException {
    File f = new File(dir(getContext()), new File(String.valueOf(uri.getLastPathSegment())).getName());
    if (!f.isFile()) throw new FileNotFoundException(uri.toString());
    return f;
  }
  @Override public boolean onCreate() { return true; }
  @Override public String getType(Uri uri) { return String.valueOf(uri.getLastPathSegment()).endsWith(".png") ? "image/png" : "application/octet-stream"; }
  @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
    return ParcelFileDescriptor.open(file(uri), ParcelFileDescriptor.MODE_READ_ONLY);
  }
  @Override public Cursor query(Uri uri, String[] want, String s, String[] a, String o) {
    String[] cols = want != null ? want : new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE };
    MatrixCursor c = new MatrixCursor(cols);
    try {
      File f = file(uri);
      Object[] row = new Object[cols.length];
      for (int i = 0; i < cols.length; i++) row[i] = OpenableColumns.DISPLAY_NAME.equals(cols[i]) ? f.getName() : OpenableColumns.SIZE.equals(cols[i]) ? (Object) f.length() : null;
      c.addRow(row);
    } catch (FileNotFoundException e) { /* empty answer */ }
    return c;
  }
  @Override public Uri insert(Uri uri, ContentValues v) { throw new UnsupportedOperationException(); }
  @Override public int delete(Uri uri, String s, String[] a) { throw new UnsupportedOperationException(); }
  @Override public int update(Uri uri, ContentValues v, String s, String[] a) { throw new UnsupportedOperationException(); }
}
