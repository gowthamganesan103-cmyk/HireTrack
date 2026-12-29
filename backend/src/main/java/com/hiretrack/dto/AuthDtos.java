package com.hiretrack.dto;

import com.hiretrack.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    public static class RegisterRequest {
        @NotBlank(message = "Full name is required")
        public String fullName;

        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        public String email;

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        public String password;

        public String phone;
        public Role role = Role.CANDIDATE;
    }

    public static class LoginRequest {
        @NotBlank(message = "Email is required")
        @Email
        public String email;

        @NotBlank(message = "Password is required")
        public String password;
    }

    public static class AuthResponse {
        public String token;
        public String tokenType = "Bearer";
        public UserProfile user;

        public AuthResponse(String token, UserProfile user) {
            this.token = token;
            this.user = user;
        }
    }

    public static class UserProfile {
        public Long id;
        public String fullName;
        public String email;
        public String phone;
        public Role role;

        public UserProfile(Long id, String fullName, String email, String phone, Role role) {
            this.id = id;
            this.fullName = fullName;
            this.email = email;
            this.phone = phone;
            this.role = role;
        }
    }
}
