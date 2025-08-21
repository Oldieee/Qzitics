package com.qztics.qzticsapp.services;

import com.qztics.qzticsapp.model.OptionVote;
import com.qztics.qzticsapp.model.Poll;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.qztics.qzticsapp.repositories.PollRepository;

import java.util.List;
import java.util.Optional;

@Service
public class PollService {

    private final PollRepository pollRepository;

    public PollService(PollRepository pollRepository) {
        this.pollRepository = pollRepository;
    }

    public Poll createPoll(Poll poll) {
        poll.setId(null);

        return pollRepository.save(poll);
    }
    public List<Poll>getAllPolls(){
        return pollRepository.findAll();
    }

    public Optional<Poll> getPollById(Long id) {
   return pollRepository.findById(id);
    }

    public void vote(Long pollId, int optionIndex) {
        Poll poll=pollRepository.findById(pollId)
                .orElseThrow(()->new RuntimeException("Poll not found"));

        List<OptionVote> options =poll.getOptions();

        if(optionIndex<0||optionIndex>= options.size()){
            throw new IllegalArgumentException("invalid option index.");
        }

        OptionVote selectedOption=options.get(optionIndex);
        selectedOption.setVoteCount(selectedOption.getVoteCount()+1);

        pollRepository.save(poll);

    }
    public void deletePoll(Long id) {
        if (!pollRepository.existsById(id)) {
            throw new RuntimeException("Poll not found with id: " + id);
        }
        pollRepository.deleteById(id);
    }
    public Poll editPoll(Long id, Poll updatedPoll) {
        return pollRepository.findById(id)
                .map(existingPoll -> {
                    existingPoll.setQuestion(updatedPoll.getQuestion());
                    existingPoll.getOptions().clear();
                    for (OptionVote option : updatedPoll.getOptions()) {
                        existingPoll.addOption(option);
                    }
                    return pollRepository.save(existingPoll);
                })
                .orElseThrow(() -> new RuntimeException("Poll not found with id: " + id));
    }
}
