import { useAppSelector } from '../hooks';
import { getStateCompliance, getTrustFriendlyStates } from '../data/stateCompliance';
import type { USState } from '../types';

const TrustsPage = () => {
  const { profile } = useAppSelector((state) => state.user);
  const state = profile?.personal.state || 'CA' as USState;
  const compliance = getStateCompliance(state);
  const trustFriendlyStates = getTrustFriendlyStates();
  const isTrustFriendly = trustFriendlyStates.includes(state);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-4">Trust Planning & Asset Protection</h1>
        <p className="text-gray-600 mb-8">
          Explore trust options for tax benefits, probate avoidance, and asset protection
        </p>

        {isTrustFriendly && (
          <div className="card bg-green-50 border-green-200 mb-8">
            <div className="flex items-start">
              <span className="text-3xl mr-4">⭐</span>
              <div>
                <h3 className="text-xl font-semibold mb-2">Excellent Trust Jurisdiction</h3>
                <p className="text-gray-700">{state} is recognized as a trust-friendly state with significant advantages for trust planning.</p>
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">State Advantages:</h4>
                  <ul className="space-y-1">
                    {compliance.trustAdvantages.advantages.map((advantage, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>{advantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6">Common Trust Types</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-semibold text-lg mb-2">Revocable Living Trust</h3>
                <p className="text-sm text-gray-600 mb-2">Most popular for estate planning. You retain control and can modify anytime.</p>
                <p className="text-xs text-gray-500"><strong>Best for:</strong> Probate avoidance, privacy, incapacity planning</p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-semibold text-lg mb-2">Irrevocable Life Insurance Trust (ILIT)</h3>
                <p className="text-sm text-gray-600 mb-2">Owns life insurance policy outside your estate for tax benefits.</p>
                <p className="text-xs text-gray-500"><strong>Best for:</strong> Estate tax reduction, asset protection</p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-lg mb-2">Charitable Remainder Trust (CRT)</h3>
                <p className="text-sm text-gray-600 mb-2">Provides income for years, then remainder goes to charity.</p>
                <p className="text-xs text-gray-500"><strong>Best for:</strong> Tax deductions, charitable giving, income generation</p>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="font-semibold text-lg mb-2">Qualified Personal Residence Trust (QPRT)</h3>
                <p className="text-sm text-gray-600 mb-2">Transfers home to beneficiaries at reduced tax cost.</p>
                <p className="text-xs text-gray-500"><strong>Best for:</strong> Estate tax reduction for valuable homes</p>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-semibold text-lg mb-2">Dynasty Trust</h3>
                <p className="text-sm text-gray-600 mb-2">Multigenerational trust that can last for centuries.</p>
                <p className="text-xs text-gray-500"><strong>Best for:</strong> Multi-generational wealth transfer, GST tax planning</p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-semibold text-lg mb-2">Special Needs Trust (SNT)</h3>
                <p className="text-sm text-gray-600 mb-2">Provides for disabled beneficiary without affecting government benefits.</p>
                <p className="text-xs text-gray-500"><strong>Best for:</strong> Supporting disabled family members</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card bg-blue-50 border-blue-200">
              <h3 className="text-xl font-semibold mb-4">Benefits of Trust Planning</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 text-xl">🏛️</span>
                  <div>
                    <p className="font-semibold">Probate Avoidance</p>
                    <p className="text-sm text-gray-600">Assets pass directly to beneficiaries without court involvement</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 text-xl">🔒</span>
                  <div>
                    <p className="font-semibold">Privacy Protection</p>
                    <p className="text-sm text-gray-600">Trusts are not public record like wills in probate</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 text-xl">💰</span>
                  <div>
                    <p className="font-semibold">Tax Benefits</p>
                    <p className="text-sm text-gray-600">Reduce estate, gift, and generation-skipping taxes</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 text-xl">🛡️</span>
                  <div>
                    <p className="font-semibold">Asset Protection</p>
                    <p className="text-sm text-gray-600">Shield assets from creditors and lawsuits</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 text-xl">👥</span>
                  <div>
                    <p className="font-semibold">Control</p>
                    <p className="text-sm text-gray-600">Specify when and how beneficiaries receive distributions</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2 text-xl">🏥</span>
                  <div>
                    <p className="font-semibold">Incapacity Planning</p>
                    <p className="text-sm text-gray-600">Trustee manages assets if you become unable to</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Trust vs. Will Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-2 text-left">Feature</th>
                      <th className="p-2 text-center">Trust</th>
                      <th className="p-2 text-center">Will</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-2">Avoids Probate</td>
                      <td className="p-2 text-center text-green-600">✓</td>
                      <td className="p-2 text-center text-red-600">✗</td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="p-2">Privacy</td>
                      <td className="p-2 text-center text-green-600">✓</td>
                      <td className="p-2 text-center text-red-600">✗</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2">Incapacity Planning</td>
                      <td className="p-2 text-center text-green-600">✓</td>
                      <td className="p-2 text-center text-red-600">✗</td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="p-2">Lower Cost</td>
                      <td className="p-2 text-center text-red-600">✗</td>
                      <td className="p-2 text-center text-green-600">✓</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2">Asset Protection</td>
                      <td className="p-2 text-center text-green-600">✓</td>
                      <td className="p-2 text-center text-red-600">✗</td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="p-2">Immediate Effect</td>
                      <td className="p-2 text-center text-green-600">✓</td>
                      <td className="p-2 text-center text-red-600">✗</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Setup Process</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Define goals and assets</li>
              <li>Choose trust type</li>
              <li>Select trustee(s)</li>
              <li>Name beneficiaries</li>
              <li>Work with estate attorney</li>
              <li>Draft trust document</li>
              <li>Fund the trust</li>
              <li>Maintain and update</li>
            </ol>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Typical Costs</h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Revocable Living Trust</p>
                <p className="text-sm text-gray-600">$1,500 - $3,000</p>
              </div>
              <div>
                <p className="font-semibold">Irrevocable Trust</p>
                <p className="text-sm text-gray-600">$3,000 - $7,000</p>
              </div>
              <div>
                <p className="font-semibold">Complex Trust Structures</p>
                <p className="text-sm text-gray-600">$5,000+</p>
              </div>
              <p className="text-xs text-gray-500 mt-4">Costs vary by state, complexity, and attorney. Often includes will and powers of attorney.</p>
            </div>
          </div>

          <div className="card bg-yellow-50 border-yellow-200">
            <h3 className="text-xl font-semibold mb-4">Important Notes</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-yellow-600 mr-2">!</span>
                <span>Trust must be properly funded to work</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-600 mr-2">!</span>
                <span>Irrevocable trusts cannot be changed</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-600 mr-2">!</span>
                <span>May need separate tax return (EIN)</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-600 mr-2">!</span>
                <span>Choose trustee carefully</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-600 mr-2">!</span>
                <span>Review and update regularly</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="card bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
          <h2 className="text-3xl font-bold mb-4">Is a Trust Right for You?</h2>
          <p className="mb-6 text-lg opacity-90">
            Consider a trust if you have:
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <span>Estate over $500,000</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <span>Real estate in multiple states</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <span>Minor or special needs beneficiaries</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <span>Privacy concerns</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <span>Blended family situation</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-3">✓</span>
              <span>Business ownership</span>
            </div>
          </div>
          <button className="bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            Consult with an Estate Attorney
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrustsPage;
