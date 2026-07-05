package com.app.task.common.advice;

import com.app.task.team.entity.Team;
import com.app.task.team.repository.TeamRepository;
import com.app.task.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;

import java.util.Collections;
import java.util.List;

@ControllerAdvice
@RequiredArgsConstructor
public class GlobalModelAdvice {

    private final UserRepository userRepository;
    private final TeamRepository teamRepository;

    @ModelAttribute("teams")
    public List<Team> teams(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return Collections.emptyList();
        }
        return userRepository.findByLoginId(userDetails.getUsername())
                .map(user -> teamRepository.findNonPersonalTeamsByUserId(user.getId()))
                .orElse(Collections.emptyList());
    }
}
