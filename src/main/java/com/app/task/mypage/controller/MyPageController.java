package com.app.task.mypage.controller;

import com.app.task.team.entity.Team;
import com.app.task.team.repository.TeamRepository;
import com.app.task.user.entity.User;
import com.app.task.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
@RequiredArgsConstructor
public class MyPageController {

    private final UserRepository userRepository;
    private final TeamRepository teamRepository;

    @GetMapping("/dashboard/teams/{teamId}/mypage")
    public String myPage(@PathVariable Long teamId, Model model,
                         @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "mypage/index";
    }

    @GetMapping("/dashboard/teams/{teamId}/mypage/edit")
    public String editForm(@PathVariable Long teamId, Model model,
                           @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "mypage/edit";
    }

    @GetMapping("/dashboard/teams/{teamId}/mypage/password")
    public String passwordForm(@PathVariable Long teamId, Model model,
                               @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "mypage/password";
    }
}
