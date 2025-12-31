import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addmanager',
  imports: [Header,Footer,RouterLink,FormsModule],
  templateUrl: './addmanager.html',
  styleUrl: './addmanager.css',
})
export class Addmanager {

  Name:string=""
  Age:number=0
  Address:string=""

  constructor(private api:ApiService,private router:Router){

  }

  handleSubmit(){
    // console.log(this.Name,this.Age,this.Address)
    const data={Name:this.Name,Age:this.Age,Address:this.Address}
    console.log(data)
    this.api.addManager(data).subscribe({
      next:(res:any)=>{
        alert("Manager Adding Successfull!!")
        this.router.navigateByUrl("/list")
      },
      error:(err:any)=>{
        console.log(err)
        alert(err)
      }
    })
  }

}
