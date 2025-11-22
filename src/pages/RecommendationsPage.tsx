import { useAppSelector } from '../hooks';
import { Link } from 'react-router-dom';

const RecommendationsPage = () => {
  const { profile, completedModules } = useAppSelector((state) => state.user);

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="card text-center">
            <h1 className="text-3xl font-bold mb-4">Personalized Recommendations</h1>
            <p className="text-gray-600 mb-6">
              Complete the onboarding assessment to receive personalized retirement planning recommendations.
            </p>
            <Link to="/onboarding" className="btn-primary inline-block">
              Start Assessment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const age = profile.personal.age;
  const state = profile.personal.state;
  const hasLifeInsurance = profile.currentCoverage.lifeInsurance.hasCoverage;
  const hasWill = profile.currentCoverage.estatePlanning.hasWill;
  const hasTrust = profile.currentCoverage.estatePlanning.hasTrust;

  const recommendations = [];

  // Life Insurance Recommendation
  if (!hasLifeInsurance && age < 65) {
    recommendations.push({
      priority: 'high',
      category: 'Life Insurance',
      title: 'Establish Life Insurance Coverage',
      description: 'You currently lack life insurance protection. This is critical for protecting your family.',
      actions: [
        'Calculate your coverage needs using our calculator',
        'Get quotes from multiple carriers',
        'Consider term life for affordability',
        'Review annually as circumstances change'
      ],
      link: '/life-insurance'
    });
  }

  // Will Recommendation
  if (!hasWill) {
    recommendations.push({
      priority: 'high',
      category: 'Estate Planning',
      title: 'Create a Will',
      description: `Without a will, ${state} intestacy laws will determine asset distribution.`,
      actions: [
        'Inventory your assets',
        'Choose an executor and guardians',
        'Consult with an estate planning attorney',
        'Execute your will with proper witnesses',
        'Store safely and inform executor of location'
      ],
      link: '/wills'
    });
  }

  // Trust Recommendation
  if (!hasTrust && (profile.personal.netWorth > 500000 || hasWill)) {
    recommendations.push({
      priority: 'medium',
      category: 'Trust Planning',
      title: 'Consider a Revocable Living Trust',
      description: 'A trust can help avoid probate, maintain privacy, and provide incapacity planning.',
      actions: [
        'Review trust benefits for your situation',
        'Understand costs and setup process',
        'Consult with a trust attorney',
        'Fund the trust properly',
        'Update beneficiary designations'
      ],
      link: '/trusts'
    });
  }

  // Annuity Recommendation
  if (age >= 55 && !profile.currentCoverage.annuities.hasAnnuity) {
    recommendations.push({
      priority: 'medium',
      category: 'Income Planning',
      title: 'Explore Annuity Options for Guaranteed Income',
      description: 'As you approach retirement, consider annuities to supplement Social Security.',
      actions: [
        'Calculate desired retirement income',
        'Compare annuity types and features',
        'Understand fees and surrender charges',
        'Review tax implications',
        'Consider as part of overall retirement strategy'
      ],
      link: '/annuities'
    });
  }

  // Age-specific recommendations
  if (age < 40) {
    recommendations.push({
      priority: 'medium',
      category: 'Retirement Savings',
      title: 'Maximize Retirement Contributions',
      description: 'Take advantage of time and compound growth.',
      actions: [
        'Contribute enough to get full employer match',
        'Consider Roth IRA for tax-free growth',
        'Increase contributions annually',
        'Review investment allocation'
      ],
      link: '/flowchart'
    });
  }

  if (age >= 50 && age < 65) {
    recommendations.push({
      priority: 'high',
      category: 'Retirement Planning',
      title: 'Utilize Catch-Up Contributions',
      description: 'You qualify for additional retirement account contributions.',
      actions: [
        'Max out 401(k) catch-up ($7,500 additional)',
        'IRA catch-up contributions ($1,000 additional)',
        'Review Social Security claiming strategies',
        'Plan for healthcare costs in retirement'
      ],
      link: '/flowchart'
    });
  }

  if (age >= 65) {
    recommendations.push({
      priority: 'high',
      category: 'Medicare & Healthcare',
      title: 'Review Medicare and Healthcare Planning',
      description: 'Ensure adequate healthcare coverage in retirement.',
      actions: [
        'Enroll in Medicare Parts A, B, and D',
        'Consider Medicare Supplement or Advantage plan',
        'Plan for long-term care needs',
        'Review prescription drug coverage'
      ],
      link: '/flowchart'
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Your Personalized Recommendations</h1>
          <p className="text-gray-600">
            Based on your profile: Age {age}, {state} resident, with {completedModules.length} modules completed
          </p>
        </div>

        {recommendations.length === 0 ? (
          <div className="card text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">Great Job!</h2>
            <p className="text-gray-600 mb-6">
              You've addressed all major retirement planning areas. Keep reviewing and updating your plan annually.
            </p>
            <Link to="/flowchart" className="btn-primary inline-block">
              Review Your Plan
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className={`card ${
                  rec.priority === 'high'
                    ? 'border-l-4 border-red-500'
                    : 'border-l-4 border-yellow-500'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                        rec.priority === 'high'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {rec.priority.toUpperCase()} PRIORITY
                    </span>
                    <span className="inline-block ml-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                      {rec.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3">{rec.title}</h3>
                <p className="text-gray-700 mb-4">{rec.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Recommended Actions:</h4>
                  <ol className="list-decimal list-inside space-y-1">
                    {rec.actions.map((action, actionIndex) => (
                      <li key={actionIndex} className="text-sm text-gray-700">
                        {action}
                      </li>
                    ))}
                  </ol>
                </div>

                <Link to={rec.link} className="btn-primary inline-block">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 card bg-primary-600 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Take Action?</h2>
          <p className="text-lg mb-6 opacity-90">
            Schedule a consultation with Blooming Tree Financials to discuss your personalized retirement plan.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-3xl mb-2">📞</div>
              <h4 className="font-semibold mb-1">Phone Consultation</h4>
              <p className="text-sm opacity-90">Speak with an advisor</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-3xl mb-2">💻</div>
              <h4 className="font-semibold mb-1">Virtual Meeting</h4>
              <p className="text-sm opacity-90">Schedule a video call</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-3xl mb-2">🏢</div>
              <h4 className="font-semibold mb-1">In-Person Meeting</h4>
              <p className="text-sm opacity-90">Visit our office</p>
            </div>
          </div>
          <button className="mt-6 bg-white text-primary-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            Schedule Consultation
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            These recommendations are educational only. Please consult with qualified professionals
            before making financial decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecommendationsPage;
