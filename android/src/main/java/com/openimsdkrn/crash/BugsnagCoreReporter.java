package com.openimsdkrn.crash;

import com.bugsnag.android.Bugsnag;
import com.bugsnag.android.Severity;
import com.bugsnag.android.Stackframe;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * The only class that touches Bugsnag. Bugsnag is a compileOnly dependency: in apps that do not
 * ship it, loading this class fails with NoClassDefFoundError, which callers catch.
 */
final class BugsnagCoreReporter {
  private BugsnagCoreReporter() {}

  static boolean notify(final CoreCrashReport report) {
    if (!Bugsnag.isStarted()) {
      return false;
    }
    Bugsnag.notify(report.toThrowable(), event -> {
      // Metadata first: if a later step fails, the event still carries the Go stack and trail.
      event.addMetadata("openim_core", report.metadata());
      event.setContext(report.where);
      event.setGroupingHash(report.groupingHash());
      // A previous run's fatal error stays handled so the current, healthy session is not counted as crashed.
      event.setSeverity(Severity.ERROR);
      com.bugsnag.android.Error error = event.getErrors().get(0);
      error.setErrorClass(report.errorClass());
      error.setErrorMessage(report.message);
      try {
        List<Stackframe> frames = error.getStacktrace();
        for (int i = 0; i < frames.size() && i < report.frames.size(); i++) {
          frames.get(i).setInProject(report.frames.get(i).inProject);
        }
      } catch (RuntimeException ignored) {
        // inProject only improves grouping.
      }
      return true;
    });
    return true;
  }

  /**
   * A handled warning for a connection the core refused to keep because chat is not offered in the
   * client's region. Carries only what the core reported; no user data is added here.
   */
  static boolean notifyRegionNotSupported(final int errCode, final String errMsg) {
    if (!Bugsnag.isStarted()) {
      return false;
    }
    final String message = "OnConnectFailed " + errCode + ": " + (errMsg == null ? "" : errMsg);
    Bugsnag.notify(new RuntimeException(message), event -> {
      Map<String, Object> metadata = new HashMap<>();
      metadata.put("errCode", errCode);
      metadata.put("errMsg", errMsg == null ? "" : errMsg);
      event.addMetadata("openim_core", metadata);
      event.setContext("onConnectFailed");
      event.setGroupingHash("OpenIMRegionNotSupported");
      event.setSeverity(Severity.WARNING);
      com.bugsnag.android.Error error = event.getErrors().get(0);
      error.setErrorClass("OpenIMRegionNotSupported");
      error.setErrorMessage(message);
      return true;
    });
    return true;
  }
}
