import { useState } from 'react';
import { useAppSelector } from '../hooks';
import { calculateLifeInsuranceNeeds, formatCurrency } from '../utils/calculators';
import type { DebtInfo } from '../types';

const LifeInsurancePage = () => {
  const { profile } = useAppSelector((state) => state.user);
  const [debt, setDebt] = useState<DebtInfo>({
    mortgage: 0,
    creditCards: 0,
    studentLoans: 0,
    autoLoans: 0,
    other: 0,
  });
  const [showCalculation, setShowCalculation] = useState(false);

  const age = profile?.personal.age || 35;
  const income = profile?.personal.income || 75000;
  const dependents = profile?.personal.dependents || 0;
  const currentCoverage = profile?.currentCoverage.lifeInsurance.coverageAmount || 0;

  const calculation = calculateLifeInsuranceNeeds(income, debt, dependents, 10, currentCoverage);

  const getRecommendationByAge = () => {
    if (age < 30) {
      return {
        title: 'Term Life Insurance (20-30 years)',
        description: 'Affordable protection during your high-need years',
        reasons: [
          'Most cost-effective coverage for young families',
          'Covers income replacement during working years',
          'Protects growing family and mortgage obligations'
        ]
      };
    } else if (age < 50) {
      return {
        title: 'Term or Universal Life Insurance',
        description: 'Balance of protection and potential cash value',
        reasons: [
          'Term for pure protection at lower cost',
          'Universal for flexibility and cash value growth',
          'Consider convertible term for future flexibility'
        ]
      };
    } else if (age < 65) {
      return {
        title: 'Permanent Life Insurance',
        description: 'Lifetime protection with estate planning benefits',
        reasons: [
          'Guaranteed lifetime coverage',
          'Cash value accumulation for supplemental retirement income',
          'Estate planning and legacy benefits'
        ]
      };
    } else {
      return {
        title: 'Final Expense or Guaranteed Issue',
        description: 'Simplified coverage for end-of-life expenses',
        reasons: [
          'No medical exam required (guaranteed issue)',
          'Covers funeral and final expenses',
          'Leaves legacy for loved ones'
        ]
      };
    }
  };

  const recommendation = getRecommendationByAge();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-4">Life Insurance Planning</h1>
        <p className="text-gray-600 mb-8">
          Calculate your coverage needs and find the right protection for your family
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Section */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6">Coverage Calculator</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Annual Income</label>
                <input
                  type="text"
                  value={formatCurrency(income)}
                  disabled
                  className="input-field bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Number of Dependents</label>
                <input
                  type="number"
                  value={dependents}
                  disabled
                  className="input-field bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mortgage Balance</label>
                <input
                  type="number"
                  value={debt.mortgage}
                  onChange={(e) => setDebt({ ...debt, mortgage: parseFloat(e.target.value) || 0 })}
                  className="input-field"
                  placeholder="250000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Credit Card Debt</label>
                <input
                  type="number"
                  value={debt.creditCards}
                  onChange={(e) => setDebt({ ...debt, creditCards: parseFloat(e.target.value) || 0 })}
                  className="input-field"
                  placeholder="5000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Student Loans</label>
                <input
                  type="number"
                  value={debt.studentLoans}
                  onChange={(e) => setDebt({ ...debt, studentLoans: parseFloat(e.target.value) || 0 })}
                  className="input-field"
                  placeholder="30000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Auto Loans</label>
                <input
                  type="number"
                  value={debt.autoLoans}
                  onChange={(e) => setDebt({ ...debt, autoLoans: parseFloat(e.target.value) || 0 })}
                  className="input-field"
                  placeholder="20000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Other Debt</label>
                <input
                  type="number"
                  value={debt.other}
                  onChange={(e) => setDebt({ ...debt, other: parseFloat(e.target.value) || 0 })}
                  className="input-field"
                  placeholder="0"
                />
              </div>
            </div>

            <button
              onClick={() => setShowCalculation(true)}
              className="btn-primary w-full"
            >
              Calculate Coverage Needed
            </button>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {showCalculation && (
              <div className="card bg-primary-50 border-primary-200">
                <h3 className="text-xl font-semibold mb-4">Your Coverage Analysis</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Income Replacement (10 years):</span>
                    <span className="font-semibold">{formatCurrency(calculation.incomeReplacement)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Debt Coverage:</span>
                    <span className="font-semibold">{formatCurrency(calculation.debtCoverage)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Education Funding:</span>
                    <span className="font-semibold">{formatCurrency(calculation.educationFunding)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Final Expenses:</span>
                    <span className="font-semibold">{formatCurrency(calculation.finalExpenses)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Total Coverage Needed:</span>
                    <span className="text-primary-600">{formatCurrency(calculation.totalNeeded)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Current Coverage:</span>
                    <span>{formatCurrency(calculation.currentCoverage)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Coverage Gap:</span>
                    <span className={calculation.gap > 0 ? 'text-red-600' : 'text-green-600'}>
                      {formatCurrency(calculation.gap)}
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded p-4">
                  <h4 className="font-semibold mb-2">Recommended Product</h4>
                  <p className="text-sm mb-2">{calculation.recommended.type}</p>
                  <p className="text-sm text-gray-600">
                    Estimated Premium: {formatCurrency(calculation.recommended.estimatedPremium)}/month
                  </p>
                </div>
              </div>
            )}

            {/* Age-Based Recommendation */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Recommendation for Your Age Group</h3>
              <div className="mb-4">
                <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Age: {age}
                </span>
              </div>
              <h4 className="font-semibold text-lg mb-2">{recommendation.title}</h4>
              <p className="text-gray-700 mb-4">{recommendation.description}</p>
              <ul className="space-y-2">
                {recommendation.reasons.map((reason, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm text-gray-700">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Types */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Life Insurance Product Types</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold">Term Life</h4>
                  <p className="text-sm text-gray-600">Pure protection for a specific period (10-30 years). Most affordable option.</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold">Whole Life</h4>
                  <p className="text-sm text-gray-600">Lifetime coverage with guaranteed cash value growth. Higher premiums.</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold">Universal Life</h4>
                  <p className="text-sm text-gray-600">Flexible premiums and death benefit with cash value accumulation.</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold">Variable Universal Life</h4>
                  <p className="text-sm text-gray-600">Investment-based cash value with market risk and growth potential.</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="font-semibold">Indexed Universal Life</h4>
                  <p className="text-sm text-gray-600">Cash value linked to market index with downside protection.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 card bg-green-50 border-green-200">
          <h3 className="text-2xl font-semibold mb-4">Next Steps</h3>
          <ol className="list-decimal list-inside space-y-2 mb-6">
            <li className="text-gray-700">Review your coverage needs with these calculations</li>
            <li className="text-gray-700">Compare quotes from multiple carriers</li>
            <li className="text-gray-700">Complete a health questionnaire or medical exam if required</li>
            <li className="text-gray-700">Review policy details with a licensed agent</li>
            <li className="text-gray-700">Complete your application and set up payments</li>
          </ol>
          <button className="btn-primary">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default LifeInsurancePage;
