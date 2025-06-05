import { Component } from '@angular/core';

@Component({
  selector: 'app-test-base',
  imports: [],
  templateUrl: './test-base.component.html',
  styleUrl: './test-base.component.css'
})
export class TestBaseComponent {

    addition(nb1: number, nb2: number): number {
    return nb1 + nb2;
  }
  
  soustraction(nb1: number, nb2: number): number {
    return nb1 - nb2;
  }

  division(nb1: number, nb2: number): number {
    if (nb2 === 0 ) {
      throw new Error('Division by zero is not allowed');
    }
    return nb1 / nb2;
  }
}
