package com.qztics.qzticsapp.repositories;

import com.qztics.qzticsapp.model.Poll;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PollRepository extends JpaRepository<Poll, Long> {
}
