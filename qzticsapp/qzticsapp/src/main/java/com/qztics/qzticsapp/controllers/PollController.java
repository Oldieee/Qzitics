package com.qztics.qzticsapp.controllers;

import com.qztics.qzticsapp.model.OptionVote;
import com.qztics.qzticsapp.model.Poll;
import com.qztics.qzticsapp.request.CreatePollRequest;
import com.qztics.qzticsapp.request.OptionVoteDto;
import com.qztics.qzticsapp.request.Vote;
import com.qztics.qzticsapp.services.PollService;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/polls")
@CrossOrigin(origins="http://localhost:4200")


public class PollController {
    private final PollService pollService;

    public PollController(PollService pollService) {
        this.pollService = pollService;
    }

    @PostMapping
    public Poll createPoll(@RequestBody CreatePollRequest req) {
        Poll poll = new Poll();
        poll.setQuestion(req.question());

        for (OptionVoteDto dto : req.options()) {
            OptionVote opt = new OptionVote(dto.optionText(), 0);
            poll.getOptions().add(opt);
        }
        return pollService.createPoll(poll);
    }

    @GetMapping
    public List<Poll> getAllPolls() {
        return pollService.getAllPolls();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Poll> getPoll(@PathVariable Long id) {
        return pollService.getPollById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/vote")
    public ResponseEntity<Void> vote(
            @PathVariable("id") Long pollId,
            @RequestBody Vote vote
    ) {
        pollService.vote(pollId, vote.getOptionIndex());
        return ResponseEntity.ok().build();
    }

    // --- EDITARE POLL (UPDATE) ---
    @PutMapping("/{id}")
    public ResponseEntity<Poll> updatePoll(
            @PathVariable Long id,
            @RequestBody CreatePollRequest req
    ) {
        return pollService.getPollById(id).map(existingPoll -> {
            existingPoll.setQuestion(req.question());

            existingPoll.getOptions().clear();
            for (OptionVoteDto dto : req.options()) {
                OptionVote opt = new OptionVote(dto.optionText(), 0);
                existingPoll.getOptions().add(opt);
            }
            Poll updatedPoll = pollService.createPoll(existingPoll);
            return ResponseEntity.ok(updatedPoll);
        }).orElse(ResponseEntity.notFound().build());
    }

    // --- ȘTERGERE POLL ---
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePoll(@PathVariable Long id) {
        if (pollService.getPollById(id).isPresent()) {
            pollService.deletePoll(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}