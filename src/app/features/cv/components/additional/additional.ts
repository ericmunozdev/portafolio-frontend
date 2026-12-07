import { Component, input } from '@angular/core';
import { iAdditional } from '../../../../core/domain/cv.model';

@Component({
  selector: 'app-additional',
  imports: [],
  templateUrl: './additional.html',
  styleUrl: './additional.css',
})
export class Additional {
  additional = input.required<iAdditional[]>();
}
