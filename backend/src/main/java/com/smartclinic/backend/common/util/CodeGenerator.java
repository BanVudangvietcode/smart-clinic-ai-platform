package com.smartclinic.backend.common.util;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.ThreadLocalRandom;

public final class CodeGenerator {

  private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

  private CodeGenerator() {
  }

  public static String generateCode(String prefix) {
    int randomSuffix = ThreadLocalRandom.current().nextInt(1000, 10000);
    return prefix + "-" + LocalDateTime.now().format(FORMATTER) + "-" + randomSuffix;
  }
}