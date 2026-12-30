package com.hiretrack.security;

import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtTokenProviderTest {

    private static final String VALID_SECRET = "0123456789abcdef0123456789abcdef";

    @Test
    void rejectsBlankJwtSecret() {
        assertThrows(IllegalArgumentException.class, () -> new JwtTokenProvider("", 60_000));
        assertThrows(IllegalArgumentException.class, () -> new JwtTokenProvider("   ", 60_000));
    }

    @Test
    void rejectsShortJwtSecret() {
        assertThrows(IllegalArgumentException.class, () -> new JwtTokenProvider("short-secret", 60_000));
    }

    @Test
    void generatesAndValidatesToken() {
        JwtTokenProvider provider = new JwtTokenProvider(VALID_SECRET, 60_000);
        UserDetails user = User.withUsername("alex@hiretrack.dev")
                .password("encoded")
                .roles("RECRUITER")
                .build();

        String token = provider.generateToken("alex@hiretrack.dev", "RECRUITER");

        assertEquals("alex@hiretrack.dev", provider.getUsernameFromToken(token));
        assertTrue(provider.validateToken(token, user));
    }

    @Test
    void rejectsTokenForDifferentUserOrMalformedToken() {
        JwtTokenProvider provider = new JwtTokenProvider(VALID_SECRET, 60_000);
        UserDetails other = User.withUsername("other@hiretrack.dev")
                .password("encoded")
                .roles("CANDIDATE")
                .build();

        String token = provider.generateToken("alex@hiretrack.dev", "RECRUITER");

        assertFalse(provider.validateToken(token, other));
        assertFalse(provider.validateToken("not-a-jwt", other));
    }
}
