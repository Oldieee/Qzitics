
package com.qztics.qzticsapp.request;

import java.util.List;

public record CreatePollRequest(
        String question,
        List<OptionVoteDto> options
) {}
