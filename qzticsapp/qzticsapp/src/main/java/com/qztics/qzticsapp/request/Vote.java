package com.qztics.qzticsapp.request;

public class Vote {
    private Long pollId;
    private int optionIndex;

    // Constructor
    public Vote() {
    }

    public Vote(Long pollId, int optionIndex) {
        this.pollId = pollId;
        this.optionIndex = optionIndex;
    }

    // Getters
    public Long getPollId() {
        return pollId;
    }

    public int getOptionIndex() {
        return optionIndex;
    }

    // Setters
    public void setPollId(Long pollId) {
        this.pollId = pollId;
    }

    public void setOptionIndex(int optionIndex) {
        this.optionIndex = optionIndex;
    }
}
