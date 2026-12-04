import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ResponseUser {
  id: number;
  username: string;
}
@Injectable({
  providedIn: 'root'
})
export class HomePageService {

  constructor(private http: HttpClient) { }

  getUser(): Observable<ResponseUser>{
    return this.http.get<ResponseUser>("/api/me/", {withCredentials: true});
  }
}
