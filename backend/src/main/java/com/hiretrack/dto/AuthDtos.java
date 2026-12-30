package com.hiretrack.dto;

import com.hiretrack.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthDtos {

    public static class RegisterRequest {
        @NotBlank(message = "Full name is required")
        @Size(min = 2, max = 120, message = "Full name must be between 2 and 120 characters")
        public String fullName;

        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        @Size(max = 150, message = "Email must not exceed 150 characters")
        public String email;

        @NotBlank(message = "Password is required")
        @Size(min = 6, max = 100, message = "Password must be between 6 and 100 characters")
        public String password;

        @Size(max = 30, message = "Phone must not exceed 30 characters")
        public String phone;
        public Role role = Role.CANDIDATE;
    }

    public static class UpdateProfileRequest {
        @NotBlank(message = "Full name is required")
        @Size(min = 2, max = 120, message = "Full name must be between 2 and 120 characters")
        public String fullName;

        @Size(max = 30, message = "Phone must not exceed 30 characters")
        public String phone;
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
