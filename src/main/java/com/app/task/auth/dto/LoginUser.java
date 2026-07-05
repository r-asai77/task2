package com.app.task.auth.dto;

import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

import java.util.Collection;

@Getter
public class LoginUser extends User {

    private final Long userId;

    public LoginUser(Long userId, String loginId, String password,
                     Collection<? extends GrantedAuthority> authorities) {
        super(loginId, password, authorities);
        this.userId = userId;
    }
}
