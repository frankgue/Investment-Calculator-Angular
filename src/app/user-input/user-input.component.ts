import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InvestmentsService } from '../services/investments.service';

@Component({
  selector: 'app-user-input',
  imports: [ReactiveFormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent implements OnInit {
  inputForm!: FormGroup;

  investmentsService = inject(InvestmentsService);

  ngOnInit() {
    this.inputForm = new FormGroup({
      initialInvestment: new FormControl(''),
      annualInvestment: new FormControl(''),
      expectedReturn: new FormControl(''),
      duration: new FormControl(''),
    });
  }

  calculateInvestmentResults() {
    let initialInvestment = this.inputForm.get('initialInvestment')?.value;
    let annualInvestment = this.inputForm.get('annualInvestment')?.value;
    let expectedReturn = this.inputForm.get('expectedReturn')?.value;
    let duration = this.inputForm.get('duration')?.value;


    this.investmentsService.calculateInvestmentResults({
      initialInvestment: initialInvestment,
      annualInvestment: annualInvestment,
      expectedReturn: expectedReturn,
      duration: duration,
    });

    this.inputForm.reset();
  }
}
