package com.app.task.team.repository;

import com.app.task.team.entity.TeamMember;
import com.app.task.team.entity.TeamMemberId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TeamMemberRepository extends JpaRepository<TeamMember, TeamMemberId> {
}
