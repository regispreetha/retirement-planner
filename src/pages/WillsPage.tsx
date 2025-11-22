import { useAppSelector } from '../hooks';
import { getStateCompliance } from '../data/stateCompliance';
import type { USState } from '../types';

const WillsPage = () => {
  const { profile } = useAppSelector((state) => state.user);
  const state = profile?.personal.state || 'CA' as USState;
  const compliance = getStateCompliance(state);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-4">Will Preparation & Estate Planning</h1>
        <p className="text-gray-600 mb-8">
          Understand state-specific requirements and protect your legacy
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card bg-blue-50 border-blue-200">
              <h2 className="text-2xl font-semibold mb-4">State Requirements: {state}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Witnesses Required</h4>
                  <p className="text-3xl font-bold text-primary-600">{compliance.willRequirements.witnessesRequired}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Notarization Required</h4>
                  <p className="text-3xl font-bold text-primary-600">{compliance.willRequirements.notarizationRequired ? 'Yes' : 'No'}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Holographic Wills Valid</h4>
                  <p className="text-lg">{compliance.willRequirements.holographicValid ? '✓ Yes (handwritten)' : '✗ Not accepted'}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Electronic Wills Valid</h4>
                  <p className="text-lg">{compliance.willRequirements.electronicValid ? '✓ Yes' : '✗ Not accepted'}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="text-2xl font-semibold mb-4">Probate Information for {state}</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Complexity:</span>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      compliance.probateLaws.complexity === 'simplified' ? 'bg-green-100 text-green-800' :
                      compliance.probateLaws.complexity === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {compliance.probateLaws.complexity.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Simplified Probate Threshold</p>
                    <p className="text-xl font-semibold">${compliance.probateLaws.threshold.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Average Duration</p>
                    <p className="text-xl font-semibold">{compliance.probateLaws.averageTimeMonths} months</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Average Cost</p>
                    <p className="text-xl font-semibold">{compliance.probateLaws.averageCostPercent}% of estate</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="text-2xl font-semibold mb-4">Essential Components of a Will</h2>
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📝</span>
                  <div>
                    <h4 className="font-semibold">Testator Information</h4>
                    <p className="text-sm text-gray-600">Your full legal name, address, and declaration of sound mind</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">👤</span>
                  <div>
                    <h4 className="font-semibold">Executor Appointment</h4>
                    <p className="text-sm text-gray-600">Trusted person to manage your estate and execute your wishes</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">👶</span>
                  <div>
                    <h4 className="font-semibold">Guardian Designation</h4>
                    <p className="text-sm text-gray-600">Who will care for minor children (if applicable)</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">💰</span>
                  <div>
                    <h4 className="font-semibold">Asset Distribution</h4>
                    <p className="text-sm text-gray-600">How your property, money, and possessions will be distributed</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">🎁</span>
                  <div>
                    <h4 className="font-semibold">Specific Bequests</h4>
                    <p className="text-sm text-gray-600">Particular items or amounts to specific beneficiaries</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✍️</span>
                  <div>
                    <h4 className="font-semibold">Signature & Witnesses</h4>
                    <p className="text-sm text-gray-600">Properly executed according to {state} requirements</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-yellow-50 border-yellow-200">
              <h2 className="text-2xl font-semibold mb-4">Special Considerations</h2>
              <ul className="space-y-2">
                {compliance.propertyRights.system === 'community' && (
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">!</span>
                    <span className="text-sm">
                      <strong>Community Property State:</strong> Special rules apply to marital property. Spouse may have automatic rights to half of community assets.
                    </span>
                  </li>
                )}
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">
                    <strong>Blended Families:</strong> Consider creating specific provisions for children from previous relationships
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">
                    <strong>Digital Assets:</strong> Include provisions for social media accounts, cryptocurrency, and online accounts
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <span className="text-sm">
                    <strong>Pet Care:</strong> Designate a caretaker and funds for pet care
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card bg-green-50 border-green-200">
              <h3 className="text-xl font-semibold mb-4">Why You Need a Will</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Control who inherits your assets</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Name guardians for minor children</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Choose your executor</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Avoid intestacy laws</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Reduce family conflicts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span className="text-sm">Express final wishes</span>
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-4">When to Update Your Will</h3>
              <ul className="space-y-2 text-sm">
                <li>• Marriage or divorce</li>
                <li>• Birth or adoption of children</li>
                <li>• Death of beneficiary or executor</li>
                <li>• Significant change in assets</li>
                <li>• Moving to a new state</li>
                <li>• Change in tax laws</li>
                <li>• Every 3-5 years minimum</li>
              </ul>
            </div>

            <div className="card bg-red-50 border-red-200">
              <h3 className="text-xl font-semibold mb-4">Without a Will...</h3>
              <p className="text-sm text-gray-700 mb-3">
                Your estate will be distributed according to {state} intestacy laws:
              </p>
              <ul className="space-y-2 text-sm">
                <li>• State decides asset distribution</li>
                <li>• Court appoints administrator</li>
                <li>• Court appoints child guardian</li>
                <li>• Longer probate process</li>
                <li>• Higher costs</li>
                <li>• Potential family disputes</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Next Steps</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm mb-4">
                <li>Inventory your assets</li>
                <li>Choose your beneficiaries</li>
                <li>Select an executor</li>
                <li>Name guardians (if applicable)</li>
                <li>Consult an estate attorney</li>
                <li>Draft and execute your will</li>
                <li>Store safely and inform executor</li>
              </ol>
              <button className="btn-primary w-full">
                Find an Estate Attorney
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WillsPage;
