import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular21');
  name: string = "sunny";
  btnDisable = true;
  url="https://angular.io/assets/images/logos/angular/angular.png"
  count: number = 0;
  count1: number | string | boolean | undefined | null = null;

  updateName(){
    this.name = "shilpa";
  }

  handleEvent(name:string){
    //alert(name);
    //const button = event.target as HTMLButtonElement;
    console.log("DEBUG_name", name);
    //console.log("DEBUG_event", button);
  }

  counter(eventName: string){
    //eventName === "minus" ? this.count-- :  this.count++; 
    this.count += eventName === "minus" ? -1 : 1;
  }

  toogleBtn(): void{
    this.btnDisable = !this.btnDisable
  }

  updateData(eventName: string, count: number){
    this.name = eventName;
    this.count = count;
  }

}
