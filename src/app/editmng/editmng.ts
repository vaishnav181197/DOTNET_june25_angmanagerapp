import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';
import { ApiService } from '../services/api-service';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-editmng',
  imports: [Header,Footer,FormsModule,RouterLink],
  templateUrl: './editmng.html',
  styleUrl: './editmng.css',
})
export class Editmng implements OnInit{

  mid:any=0
  manager:any={name:"",age:"",address:""}


  constructor(private ar:ActivatedRoute,private api:ApiService,private cdr:ChangeDetectorRef){
    
  }

  ngOnInit(): void {
    this.ar.params.subscribe({
      next:(res:any)=>{
        // console.log(res)
        this.mid=res.id
        this.getManagerData(this.mid)
      }
    })
  }


  getManagerData(id:any){
    this.api.getManagerWithId(id).subscribe({
      next:(res:any)=>{
        console.log(res)
        this.manager=res
        this.cdr.detectChanges()
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

}
