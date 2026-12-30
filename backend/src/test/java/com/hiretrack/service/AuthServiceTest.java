package com.hiretrack.service;

import com.hiretrack.dto.AuthDtos.AuthResponse;
import com.hiretrack.dto.AuthDtos.RegisterRequest;
import com.hiretrack.dto.AuthDtos.UpdateProfileRequest;
import com.hiretrack.dto.AuthDtos.UserProfile;
import com.hiretrack.entity.User;
import com.hiretrack.enums.Role;
import com.hiretrack.exception.BadRequestException;
import com.hiretrack.repository.UserRepository;
import com.hiretrack.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class AuthServiceTest {

    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;
    private JwtTokenProvider jwtTokenProvider;
    private AuthService authService;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        passwordEncoder = mock(PasswordEncoder.class);
        jwtTokenProvider = new JwtTokenProvider("0123456789abcdef0123456789abcdef", 60_000);
        AuthenticationManager authenticationManager = mock(AuthenticationManager.class);
        authService = new AuthService(userRepository, passwordEncoder, jwtTokenProvider, authenticationManager);
    }

    @Test
    void registerAlwaysAssignsCandidateRoleAndTrimsEmail() {
        RegisterRequest req = new RegisterRequest();
        req.fullName = "  Alex Admin  ";
        req.email = "  ALEX@Example.com  ";
        req.password = "password123";
        req.phone = " 555-0100 ";
        req.role = Role.ADMIN;

        when(userRepository.existsByEmail("alex@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password123")).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        AuthResponse response = authService.register(req);

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());
        assertEquals(Role.CANDIDATE, captor.getValue().getRole());
        assertEquals("alex@example.com", captor.getValue().getEmail());
        assertEquals("Alex Admin", captor.getValue().getFullName());
        assertEquals("555-0100", captor.getValue().getPhone());
        assertEquals("alex@example.com", jwtTokenProvider.getUsernameFromToken(response.token));
    }

    @Test
    void registerRejectsDuplicateNormalizedEmail() {
        RegisterRequest req = new RegisterRequest();
        req.fullName = "Alex";
        req.email = "  USER@example.com ";
        req.password = "password123";

        when(userRepository.existsByEmail("user@example.com")).thenReturn(true);

        assertThrows(BadRequestException.class, () -> authService.register(req));
    }

    @Test
    void updateProfileTrimsFieldsAndUpdatesPhone() {
        User existing = new User();
        existing.setEmail("user@example.com");
        existing.setFullName("Old Name");
        existing.setRole(Role.CANDIDATE);

        UpdateProfileRequest req = new UpdateProfileRequest();
        req.fullName = "  New Name  ";
        req.phone = "  555-9999  ";

        when(userRepository.findByEmail("user@example.com")).thenReturn(Optional.of(existing));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        UserProfile updated = authService.updateProfile("user@example.com", req);

        assertEquals("New Name", updated.fullName);
        assertEquals("555-9999", updated.phone);
    }
}
