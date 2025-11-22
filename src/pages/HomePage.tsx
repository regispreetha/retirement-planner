import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Retirement Planning Made Simple
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Navigate your financial future with confidence through our
            interactive visual flowchart guidance system
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/onboarding"
              className="btn-primary text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              Get Started
            </Link>
            <Link
              to="/flowchart"
              className="btn-secondary text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              View Planning Flowchart
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="card text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-semibold mb-2">Life Insurance</h3>
            <p className="text-gray-600">
              Calculate your coverage needs and find the right protection for
              your family
            </p>
          </div>

          <div className="card text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Annuities</h3>
            <p className="text-gray-600">
              Plan for guaranteed income streams and secure your retirement
            </p>
          </div>

          <div className="card text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📜</div>
            <h3 className="text-xl font-semibold mb-2">Wills</h3>
            <p className="text-gray-600">
              Understand state-specific requirements and protect your legacy
            </p>
          </div>

          <div className="card text-center hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🏛️</div>
            <h3 className="text-xl font-semibold mb-2">Trusts</h3>
            <p className="text-gray-600">
              Explore trust options for tax benefits and asset protection
            </p>
          </div>
        </div>

        {/* Value Propositions */}
        <div className="card max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Why Choose Our Platform?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="text-2xl text-primary-600">✓</div>
              <div>
                <h4 className="font-semibold mb-1">
                  State-Specific Guidance
                </h4>
                <p className="text-gray-600">
                  Customized advice for all 50 states including tax implications
                  and legal requirements
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl text-primary-600">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Age-Appropriate Planning</h4>
                <p className="text-gray-600">
                  Tailored recommendations based on your life stage and goals
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl text-primary-600">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Visual Flowchart</h4>
                <p className="text-gray-600">
                  Interactive decision tree that guides you step-by-step
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl text-primary-600">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Comprehensive Analysis</h4>
                <p className="text-gray-600">
                  Advanced calculators for insurance, annuities, and estate
                  planning
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl text-primary-600">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Save Your Progress</h4>
                <p className="text-gray-600">
                  Continue where you left off and track your planning journey
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl text-primary-600">✓</div>
              <div>
                <h4 className="font-semibold mb-1">Expert Consultation</h4>
                <p className="text-gray-600">
                  Connect with Blooming Tree Financials professionals
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary-600 text-white rounded-2xl p-12 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Secure Your Financial Future?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Start your personalized retirement planning journey today
          </p>
          <Link
            to="/onboarding"
            className="inline-block bg-white text-primary-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors shadow-lg text-lg"
          >
            Begin Your Assessment
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center text-sm text-gray-600">
          <p>
            This tool provides educational information only. Please consult with
            qualified professionals before making financial decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
