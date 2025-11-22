import { useState } from 'react';
import { useAppSelector } from '../hooks';
import { calculateAnnuityIncome, formatCurrency } from '../utils/calculators';

const AnnuitiesPage = () => {
  const { profile } = useAppSelector((state) => state.user);
  const [principal, setPrincipal] = useState(100000);
  const [annuityType, setAnnuityType] = useState<'fixed' | 'variable' | 'indexed' | 'immediate' | 'deferred'>('fixed');

  const age = profile?.personal.age || 65;
  const gender = 'male' as const; // Would be collected in onboarding

  const projection = calculateAnnuityIncome(principal, age, gender, annuityType);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-4">Annuities & Income Planning</h1>
        <p className="text-gray-600 mb-8">
          Calculate guaranteed lifetime income and secure your retirement
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="card mb-6">
              <h2 className="text-2xl font-semibold mb-6">Income Projection Calculator</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Investment Amount</label>
                  <input
                    type="number"
                    value={principal}
                    onChange={(e) => setPrincipal(parseFloat(e.target.value) || 0)}
                    className="input-field"
                    placeholder="100000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Your Age</label>
                  <input
                    type="number"
                    value={age}
                    disabled
                    className="input-field bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Annuity Type</label>
                  <select
                    value={annuityType}
                    onChange={(e) => setAnnuityType(e.target.value as any)}
                    className="input-field"
                  >
                    <option value="fixed">Fixed Annuity</option>
                    <option value="variable">Variable Annuity</option>
                    <option value="indexed">Indexed Annuity</option>
                    <option value="immediate">Immediate Annuity</option>
                    <option value="deferred">Deferred Annuity</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="card bg-blue-50 border-blue-200">
              <h3 className="text-xl font-semibold mb-4">Projected Monthly Income</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span>Conservative Scenario:</span>
                  <span className="font-bold text-lg">{formatCurrency(projection.projectedMonthlyIncome.conservative)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Moderate Scenario:</span>
                  <span className="font-bold text-lg text-primary-600">{formatCurrency(projection.projectedMonthlyIncome.moderate)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Aggressive Scenario:</span>
                  <span className="font-bold text-lg">{formatCurrency(projection.projectedMonthlyIncome.aggressive)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between items-center">
                  <span>Guaranteed Income:</span>
                  <span className="font-bold text-lg text-green-600">{formatCurrency(projection.guaranteedIncome)}</span>
                </div>
              </div>

              <div className="bg-white rounded p-4 space-y-2">
                <div className="flex items-center text-sm">
                  <span className={`inline-block w-4 h-4 rounded mr-2 ${projection.lifetimeIncome ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span>Lifetime Income Guarantee</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className={`inline-block w-4 h-4 rounded mr-2 ${projection.inflationAdjusted ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span>Inflation Protection Available</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="inline-block w-4 h-4 rounded mr-2 bg-blue-500" />
                  <span>Tax-Deferred Growth</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Annuity Product Types</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold">Fixed Annuity</h4>
                  <p className="text-sm text-gray-600">Guaranteed interest rate for predictable growth. Lowest risk, moderate returns.</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold">Variable Annuity</h4>
                  <p className="text-sm text-gray-600">Investment in sub-accounts with market exposure. Higher growth potential with market risk.</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold">Indexed Annuity</h4>
                  <p className="text-sm text-gray-600">Returns linked to market index with principal protection. Balanced risk/reward.</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold">Immediate Annuity</h4>
                  <p className="text-sm text-gray-600">Income starts immediately. Convert lump sum to guaranteed lifetime income.</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h4 className="font-semibold">Deferred Annuity</h4>
                  <p className="text-sm text-gray-600">Accumulation phase before income starts. Tax-deferred growth for future income.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Key Benefits</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Guaranteed lifetime income you can't outlive</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Tax-deferred growth potential</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Protection from market volatility (certain types)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Death benefit for beneficiaries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Complements Social Security and pensions</span>
                </li>
              </ul>
            </div>

            <div className="card bg-yellow-50 border-yellow-200">
              <h3 className="text-xl font-semibold mb-4">Important Considerations</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">Surrender charges typically apply for 5-10 years</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">Early withdrawal penalties before age 59½</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">Income payments are taxed as ordinary income</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">Fees vary by product type and features</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 card bg-green-50 border-green-200">
          <h3 className="text-2xl font-semibold mb-4">Integration with Your Retirement Plan</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Layer 1: Social Security</h4>
              <p className="text-sm text-gray-700">Foundation of guaranteed income</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Layer 2: Pension/Annuity</h4>
              <p className="text-sm text-gray-700">Additional guaranteed income stream</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Layer 3: 401(k)/IRA</h4>
              <p className="text-sm text-gray-700">Flexible savings for discretionary spending</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnuitiesPage;
