package com.app.task.user.service;

import com.app.task.user.dto.UserRegisterForm;
import com.app.task.user.entity.User;
import com.app.task.user.repository.UserRepository;
import com.app.task.team.entity.Team;
import com.app.task.team.entity.TeamMember;
import com.app.task.team.entity.TeamMemberId;
import com.app.task.team.repository.TeamMemberRepository;
import com.app.task.team.repository.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final TeamRepository teamRepository;
    private final TeamMemberRepository teamMemberRepository;
    private final PasswordEncoder passwordEncoder;

    public boolean existsByLoginId(String loginId) {
        return userRepository.existsByLoginId(loginId);
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Transactional
    public User register(UserRegisterForm form) {
        User user = new User();
        user.setLoginId(form.getLoginId());
        user.setPassword(passwordEncoder.encode(form.getPassword()));
        user.setLastName(form.getLastName());
        user.setFirstName(form.getFirstName());
        user.setEmail(form.getEmail());
        user.setPhone(form.getPhone());
        userRepository.save(user);

        Team personalTeam = new Team();
        personalTeam.setName(form.getLastName() + form.getFirstName() + "のマイチーム");
        personalTeam.setPersonal(true);
        teamRepository.save(personalTeam);

        TeamMember member = new TeamMember();
        member.setId(new TeamMemberId(personalTeam.getId(), user.getId()));
        member.setTeam(personalTeam);
        member.setUser(user);
        member.setRole("OWNER");
        teamMemberRepository.save(member);

        return user;
    }
}
