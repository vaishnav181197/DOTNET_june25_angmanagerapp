import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

   managers=signal<any[]>([]);


  baseUrl:string="http://localhost:5191"

  constructor(private http:HttpClient){}

  getManagerList(){
    return this.http.get(`${this.baseUrl}/api/Manager/getall`)
  }

  addManager(data:any){
    return this.http.post(`${this.baseUrl}/api/Manager/addmng`,data)
  }
  
  deleteManager(id:any){
    return this.http.delete(`${this.baseUrl}/api/Manager/deletemng/${id}`)
  }

  getManagerWithId(id:any){
    return this.http.get(`${this.baseUrl}/api/Manager/getbyid/${id}`)
  }
}
