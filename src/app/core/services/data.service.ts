import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable, map } from 'rxjs';

/** Images can be stored as 'photo.jpg'. Some crawlers ignore <base>, so make the path start at the root. */
const rootImage = <T extends { image?: string } | null>(item: T): T =>
  item?.image && !/^(\/|https?:|data:)/.test(item.image) ? { ...item, image: '/' + item.image } : item;

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders() {
    const token = this.authService.token();
    return {
      'Authorization': `Bearer ${token}`
    };
  }

  get token() {
    return this.authService.token();
  }

  // Academy Courses
  getCourses(): Observable<any[]> {
    return this.http.get<any[]>('/api/academy').pipe(map(list => list.map(rootImage)));
  }

  createCourse(course: any): Observable<any> {
    return this.http.post<any>('/api/academy', course, { headers: this.getHeaders() });
  }

  updateCourse(course: any): Observable<any> {
    return this.http.put<any>('/api/academy', course, { headers: this.getHeaders() });
  }

  deleteCourse(id: string): Observable<any> {
    return this.http.delete<any>(`/api/academy?id=${id}`, { headers: this.getHeaders() });
  }

  // Blog Posts
  getBlogPosts(): Observable<any[]> {
    return this.http.get<any[]>('/api/blog').pipe(map(list => list.map(rootImage)));
  }

  /** List fields only (no content): for public list pages. */
  getBlogSummaries(): Observable<any[]> {
    return this.http.get<any[]>('/api/blog?summary=1').pipe(map(list => list.map(rootImage)));
  }

  getBlogPost(slug: string): Observable<any> {
    return this.http.get<any>(`/api/blog?slug=${slug}`).pipe(map(rootImage));
  }

  createBlogPost(post: any): Observable<any> {
    return this.http.post<any>('/api/blog', post, { headers: this.getHeaders() });
  }

  updateBlogPost(post: any): Observable<any> {
    return this.http.put<any>('/api/blog', post, { headers: this.getHeaders() });
  }

  deleteBlogPost(id: string): Observable<any> {
    return this.http.delete<any>(`/api/blog?id=${id}`, { headers: this.getHeaders() });
  }

  // Lead Submission
  submitLead(leadData: any): Observable<any> {
    return this.http.post<any>('/api/emails/lead', leadData);
  }
}
