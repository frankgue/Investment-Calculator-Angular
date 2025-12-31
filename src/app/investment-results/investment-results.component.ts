import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { InvestmentsService } from '../services/investments.service';

@Component({
  selector: 'app-investment-results',
  imports: [CurrencyPipe],
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css'
})
export class InvestmentResultsComponent {

  
  investmentsService = inject(InvestmentsService);

  resultsData = computed(() => this.investmentsService.getAnnualDataResult());

}
