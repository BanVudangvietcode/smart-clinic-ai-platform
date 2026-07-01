package com.smartclinic.backend.common.util;

import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

public final class DateTimeUtil {

  private static final ZoneId UTC = ZoneId.of("UTC");
  private static final DateTimeFormatter ISO_FORMATTER = DateTimeFormatter.ISO_OFFSET_DATE_TIME;

  private DateTimeUtil() {
  }

  public static Instant now() {
    return Instant.now();
  }

  public static ZonedDateTime nowUtc() {
    return ZonedDateTime.now(UTC);
  }

  public static String formatUtc(Instant instant) {
    return instant.atZone(UTC).format(ISO_FORMATTER);
  }
}