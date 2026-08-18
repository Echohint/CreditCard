package com.ngos.backend.controller;

import com.ngos.backend.dto.JwtAuthenticationResponse;
import com.ngos.backend.dto.LoginRequest;
import com.ngos.backend.dto.UserDto;
import com.ngos.backend.security.CustomUserDetails;
import com.ngos.backend.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = tokenProvider.generateToken(authentication);
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

        UserDto userDto = UserDto.builder()
                .id(userDetails.getId())
                .username(userDetails.getUsername())
                .name(userDetails.getUser().getName())
                .role(userDetails.getUser().getRole())
                .build();

        return ResponseEntity.ok(new JwtAuthenticationResponse(jwt, userDto));
    }
}
