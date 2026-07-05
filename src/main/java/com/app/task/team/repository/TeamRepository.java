package com.app.task.team.repository;

import com.app.task.team.entity.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface TeamRepository extends JpaRepository<Team, Long> {

    @Query("SELECT t FROM Team t JOIN TeamMember tm ON tm.team = t WHERE tm.user.id = :userId AND t.isPersonal = true")
    Optional<Team> findPersonalTeamByUserId(@Param("userId") Long userId);

    @Query("SELECT t FROM Team t JOIN TeamMember tm ON tm.team = t WHERE tm.user.id = :userId AND t.isPersonal = false ORDER BY t.createdAt ASC")
    java.util.List<Team> findNonPersonalTeamsByUserId(@Param("userId") Long userId);
}
