import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ApiTask {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskApiService {

  private http = inject(HttpClient);

  private url =
    'https://jsonplaceholder.typicode.com/todos?_limit=5';

  getTasks(): Observable<ApiTask[]> {
    return this.http.get<ApiTask[]>(this.url);
  }

}