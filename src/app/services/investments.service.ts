import { Injectable } from '@angular/core';
import { InvestmentAnnualResult } from '../models/investment-annual-result.model';
import { InvestmentInput } from '../models/investment-input.model';

@Injectable({
  providedIn: 'root'
})
export class InvestmentsService {

  annualData: InvestmentAnnualResult[] = [];

  constructor() { }


   calculateInvestmentResults(data: InvestmentInput) {
  
      let { initialInvestment, annualInvestment, expectedReturn, duration } =
        data;
  
      let investmentValue = initialInvestment;
  
      for (let i = 0; i < duration; i++) {
        const year = i + 1;
        const interestEarnedInYear = investmentValue * (expectedReturn / 100);
        investmentValue += interestEarnedInYear + annualInvestment;
        const totalInterest =
          investmentValue - annualInvestment * year - initialInvestment;
        this.annualData.push({
          year: year,
          interest: interestEarnedInYear,
          valueEndOfYear: investmentValue,
          annualInvestment: annualInvestment,
          totalInterest: totalInterest,
          totalAmountInvested: initialInvestment + annualInvestment * year,
        });
      }
      console.log(this.annualData);
      // return annualData;
    }

    getAnnualDataResult(){
      return this.annualData;
    }


}
