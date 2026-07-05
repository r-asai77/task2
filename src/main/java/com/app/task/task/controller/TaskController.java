package com.app.task.task.controller;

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
public class TaskController {

    private final UserRepository userRepository;
    private final TeamRepository teamRepository;

    @GetMapping("/dashboard/teams/{teamId}/tasks")
    public String taskList(@PathVariable Long teamId, Model model,
                           @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "task/list";
    }

    @GetMapping("/dashboard/teams/{teamId}/projects/{projectId}/tasks/{taskId}")
    public String taskDetail(@PathVariable Long teamId, @PathVariable Long projectId,
                             @PathVariable Long taskId, Model model,
                             @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "task/detail";
    }

    @GetMapping("/dashboard/teams/{teamId}/projects/{projectId}/tasks/new")
    public String taskNew(@PathVariable Long teamId, @PathVariable Long projectId,
                          Model model, @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "task/form";
    }

    @GetMapping("/dashboard/teams/{teamId}/projects/{projectId}/tasks/{taskId}/edit")
    public String taskEdit(@PathVariable Long teamId, @PathVariable Long projectId,
                           @PathVariable Long taskId, Model model,
                           @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByLoginId(userDetails.getUsername()).orElseThrow();
        Team team = teamRepository.findById(teamId).orElseThrow();
        model.addAttribute("user", user);
        model.addAttribute("team", team);
        return "task/form";
    }
}
