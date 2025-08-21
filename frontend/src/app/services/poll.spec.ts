// src/app/services/poll.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { PollService, Poll, CreatePollRequest, VoteRequest, OptionVoteDto} from './poll.service';
import { environment } from '../../environments/environment';

describe('PollService', () => {
  let service: PollService;
  let httpMock: HttpTestingController;
  const apiBase = `${environment.apiUrl}/polls`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PollService]
    });
    service = TestBed.inject(PollService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensure no unexpected requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getPolls() should GET an array of polls', () => {
    const mockPolls: Poll[] = [
      { id: 1, question: 'Q1', options: [{ id: 1, optionText: 'A', voteCount: 0 }] },
      { id: 2, question: 'Q2', options: [{ id: 2, optionText: 'B', voteCount: 0 }] }
    ];

    service.getPolls().subscribe(polls => {
      expect(polls.length).toBe(2);
      expect(polls).toEqual(mockPolls);
    });

    const req = httpMock.expectOne(apiBase);
    expect(req.request.method).toBe('GET');
    req.flush(mockPolls);
  });

  it('getPoll(id) should GET a single poll', () => {
    const mock: Poll = { id: 1, question: 'Q1', options: [{ id: 1, optionText: 'A', voteCount: 0 }] };

    service.getPoll(1).subscribe(poll => {
      expect(poll).toEqual(mock);
    });

    const req = httpMock.expectOne(`${apiBase}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('createPoll() should POST and return the new poll', () => {
    const createReq: CreatePollRequest = {
    question: 'New',
    options: [
      { optionText: 'X', voteCount: 0 },
      { optionText: 'Y', voteCount: 0 }
    ] as OptionVoteDto[]};
    const created: Poll = { id: 3, question: 'New', options: [] };

    service.createPoll(createReq).subscribe(poll => {
      expect(poll).toEqual(created);
    });

    const req = httpMock.expectOne(apiBase);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(createReq);
    req.flush(created);
  });
it('vote() should POST to vote endpoint', () => {
  const voteReq: VoteRequest = { optionId: 5 };  // ← use optionId

  service.vote(2, voteReq).subscribe(res => {
    expect(res).toBeUndefined();
  });

  const req = httpMock.expectOne(`${apiBase}/2/vote`);
  expect(req.request.method).toBe('POST');
  expect(req.request.body).toEqual(voteReq);
  req.flush(null);
});
});
