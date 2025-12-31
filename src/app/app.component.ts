import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import { InvestmentResultsComponent } from './investment-results/investment-results.component';
import { InvestmentAnnualResult } from './models/investment-annual-result.model';
import { InvestmentsService } from './services/investments.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [HeaderComponent, UserInputComponent, InvestmentResultsComponent],
})
export class AppComponent {

    constructor(public investmentService: InvestmentsService){}

   annualResultData = signal<InvestmentAnnualResult[] | undefined> (undefined)
}
