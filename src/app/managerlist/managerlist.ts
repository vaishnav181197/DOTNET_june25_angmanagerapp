import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api-service';
import { OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { signal } from '@angular/core';


@Component({
  selector: 'app-managerlist',
  imports: [Header,Footer,RouterLink],
  templateUrl: './managerlist.html',
  styleUrl: './managerlist.css',
})
export class Managerlist implements OnInit{

  managerList:any[]=[]
  managers=signal<any>([]);

  constructor(private api:ApiService,private cdr:ChangeDetectorRef){
  }

  ngOnInit(): void {
    this.getData()
  }

  getData(){
    this.api.getManagerList().subscribe({
      next:(res:any)=>{
        // console.log(res)
        this.managerList=[...res]
        this.managers.set(res)
        console.log(this.managers())
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

  deleteMng(id:any){
    console.log("delete")
    this.api.deleteManager(id).subscribe({
      next:(res:any)=>{
        console.log(res)
        alert("Manager Deleted!")
        this.getData()
      },
      error:(er:any)=>{
        console.log(er)
        alert(er)
      }
    })
  }

}
