import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: true,          // only if it's a standalone component
  imports: [],
  templateUrl: './hello.html',
  styleUrls: ['./hello.css'],
})
export class HelloComponent { }
