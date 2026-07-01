package com.smartclinic.backend.security;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

  private static final String HMAC_ALGORITHM = "HmacSHA256";

  @Value("${app.jwt.secret}")
  private String secret;

  @Value("${app.jwt.expiration-ms}")
  private long expirationMs;

  public String generateToken(UserDetails userDetails) {
    long expiresAt = Instant.now().toEpochMilli() + expirationMs;
    String payload = userDetails.getUsername() + "|" + expiresAt;
    return encode(payload) + "." + sign(payload);
  }

  public String extractUsername(String token) {
    String payload = decodePayload(token);
    if (payload == null || !payload.contains("|")) {
      return null;
    }

    return payload.split("\\|", 2)[0];
  }

  public boolean isTokenValid(String token, UserDetails userDetails) {
    String payload = decodePayload(token);
    if (payload == null || !payload.contains("|")) {
      return false;
    }

    String[] parts = payload.split("\\|", 2);
    String username = parts[0];
    long expiresAt = Long.parseLong(parts[1]);

    return username.equals(userDetails.getUsername())
      && Instant.now().toEpochMilli() < expiresAt
      && sign(payload).equals(extractSignature(token));
  }

  private String decodePayload(String token) {
    if (token == null || !token.contains(".")) {
      return null;
    }

    String encodedPayload = token.split("\\.", 2)[0];
    return new String(Base64.getUrlDecoder().decode(encodedPayload), StandardCharsets.UTF_8);
  }

  private String extractSignature(String token) {
    if (token == null || !token.contains(".")) {
      return null;
    }

    return token.split("\\.", 2)[1];
  }

  private String encode(String value) {
    return Base64.getUrlEncoder().withoutPadding().encodeToString(value.getBytes(StandardCharsets.UTF_8));
  }

  private String sign(String value) {
    try {
      Mac mac = Mac.getInstance(HMAC_ALGORITHM);
      SecretKeySpec secretKeySpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), HMAC_ALGORITHM);
      mac.init(secretKeySpec);
      byte[] signatureBytes = mac.doFinal(value.getBytes(StandardCharsets.UTF_8));
      return Base64.getUrlEncoder().withoutPadding().encodeToString(signatureBytes);
    } catch (Exception exception) {
      throw new IllegalStateException("Unable to sign JWT token", exception);
    }
  }
}