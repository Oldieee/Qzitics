package com.qztics.qzticsapp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "option_vote")
public class OptionVote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String optionText;
    private int voteCount;

    // Default constructor needed by JPA
    public OptionVote() { }

    public OptionVote(String optionText, int voteCount) {
        this.optionText = optionText;
        this.voteCount = voteCount;
    }

    // Getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOptionText() { return optionText; }
    public void setOptionText(String optionText) { this.optionText = optionText; }

    public int getVoteCount() { return voteCount; }
    public void setVoteCount(int voteCount) { this.voteCount = voteCount; }
}
