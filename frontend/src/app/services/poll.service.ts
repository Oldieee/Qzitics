import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';


export interface PollOption {
  id: number;
  optionText: string;
  voteCount: number;
}


export interface Poll {
  id: number;
  question: string;
  options: PollOption[];
}


export interface OptionVoteDto {
  optionText: string;
  voteCount: number;  // always start at 0
}

export interface CreatePollRequest {
  question: string;
  options: OptionVoteDto[];
}

export interface VoteRequest {
  optionId: number;   
}

@Injectable({
  providedIn: 'root'
})
export class PollService {
  private apiUrl = `${environment.apiUrl}/polls`;

  constructor(private http: HttpClient) {}


  getPolls(): Observable<Poll[]> {
    return this.http.get<Poll[]>(`${this.apiUrl}`);
  }

 
 getPoll(pollId: number): Observable<Poll> {
    return this.http.get<Poll>(`${this.apiUrl}/${pollId}`);
  }

  createPoll(data: CreatePollRequest): Observable<Poll> {
    return this.http.post<Poll>(this.apiUrl, data);
  }
updatePoll(id: number, data: { question: string; options: { optionText: string; voteCount: number; }[] }) {
  return this.http.put(`${this.apiUrl}/${id}`, data);
}

deletePoll(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
vote(pollId: number, optionIndex: number): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/${pollId}/vote`,
      { 
        pollId: pollId,          // 🟢 pollId pentru backend
        optionIndex: optionIndex // 🟢 optionIndex pentru backend
      }
    );
  }
}
