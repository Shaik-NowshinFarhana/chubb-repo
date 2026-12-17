import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeGradePipe } from './employee-grade-pipe';
import { FileSizeConversionPipe } from './file-size-conversion-pipe';
import { DiscountpipePipe } from './discountpipe-pipe';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterOutlet, EmployeeGradePipe, FileSizeConversionPipe, DiscountpipePipe,CurrencyPipe],
  standalone: true,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
 
  marks=85;

  bytes=2048;

  discount1=5000;
  discount2=1000;
  discount3=8000;
}
