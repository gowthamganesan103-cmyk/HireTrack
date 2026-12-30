package com.hiretrack.service;

import com.hiretrack.dto.AuthDtos.*;
import com.hiretrack.entity.User;
import com.hiretrack.enums.Role;
import com.hiretrack.exception.BadRequestException;
import com.hiretrack.exception.ResourceNotFoundException;
import com.hiretrack.repository.UserRepository;
import com.hiretrack.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider jwtTokenProvider,
                       AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
        this.authenticationManager = authenticationManager;
    }

    public AuthResponse register(RegisterRequest req) {
        String normalizedEmail = req.email.trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new BadRequestException("An account with this email already exists");
        }

        User user = new User();
        user.setFullName(req.fullName.trim());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(req.password));
        user.setPhone(req.phone != null ? req.phone.trim() : null);
        // Self-registration always receives the least-privileged role.
        user.setRole(Role.CANDIDATE);
        user = userRepository.save(user);

        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, toProfile(user));
    }

    public AuthResponse login(LoginRequest req) {
        String normalizedEmail = req.email.trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, req.password)
        );
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponse(token, toProfile(user));
    }

    public UserProfile getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return toProfile(user);
    }

    public UserProfile updateProfile(String email, UpdateProfileRequest req) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setFullName(req.fullName.trim());
        user.setPhone(req.phone != null && !req.phone.isBlank() ? req.phone.trim() : null);
        return toProfile(userRepository.save(user));
    }

    private UserProfile toProfile(User user) {
        return new UserProfile(user.getId(), user.getFullName(), user.getEmail(), user.getPhone(), user.getRole());
    }
}
