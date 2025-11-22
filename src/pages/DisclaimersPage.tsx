import { legalDisclaimers } from '../data/disclaimers';

const DisclaimersPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4">Legal Disclaimers & Important Information</h1>
        <p className="text-gray-600 mb-8">
          Please read these disclaimers carefully before using this retirement planning tool.
        </p>

        <div className="space-y-6">
          {legalDisclaimers.map((disclaimer, index) => (
            <div key={index} className="card">
              <div className="flex items-start mb-4">
                <span className="text-3xl mr-4">
                  {disclaimer.type === 'general' && '📋'}
                  {disclaimer.type === 'insurance' && '🛡️'}
                  {disclaimer.type === 'tax' && '💰'}
                  {disclaimer.type === 'legal' && '⚖️'}
                  {disclaimer.type === 'investment' && '📈'}
                </span>
                <div>
                  <h2 className="text-2xl font-bold mb-1">{disclaimer.title}</h2>
                  {disclaimer.required && (
                    <span className="inline-block bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold">
                      REQUIRED
                    </span>
                  )}
                </div>
              </div>
              <div className="prose max-w-none">
                {disclaimer.content.split('\n\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-700 mb-4 text-sm leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div className="card bg-blue-50 border-blue-200">
            <h2 className="text-2xl font-bold mb-4">How to Use This Tool</h2>
            <div className="space-y-3 text-sm text-gray-700">
              <p>
                <strong>1. Educational Purpose:</strong> This tool is designed to provide general education about
                retirement planning concepts. It is not a substitute for professional advice.
              </p>
              <p>
                <strong>2. Personalized Guidance:</strong> While the tool provides personalized recommendations
                based on your inputs, these are general guidelines. Your specific situation may require different
                strategies.
              </p>
              <p>
                <strong>3. Professional Consultation:</strong> Before making any financial, legal, or tax decisions,
                consult with qualified professionals who can review your complete situation.
              </p>
              <p>
                <strong>4. Information Accuracy:</strong> Ensure all information you provide is accurate. The quality
                of recommendations depends on the accuracy of your inputs.
              </p>
              <p>
                <strong>5. Regular Updates:</strong> Financial situations and laws change. Review and update your
                retirement plan regularly.
              </p>
            </div>
          </div>

          <div className="card bg-yellow-50 border-yellow-200">
            <h2 className="text-2xl font-bold mb-4">Professional Guidance Required</h2>
            <p className="text-gray-700 mb-4">
              The following professionals should be consulted for comprehensive retirement planning:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold mb-2">📊 Financial Advisor / CFP</h3>
                <p className="text-sm text-gray-600">
                  Investment advice, retirement income planning, asset allocation
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold mb-2">🛡️ Insurance Agent</h3>
                <p className="text-sm text-gray-600">
                  Life insurance, annuities, long-term care insurance
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold mb-2">⚖️ Estate Attorney</h3>
                <p className="text-sm text-gray-600">
                  Wills, trusts, powers of attorney, estate planning documents
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold mb-2">💰 CPA / Tax Professional</h3>
                <p className="text-sm text-gray-600">
                  Tax planning, tax return preparation, tax-efficient strategies
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Data Privacy & Security</h2>
            <p className="text-gray-700 mb-4">
              Your privacy and data security are important to us:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>All data is stored locally in your browser by default</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>We do not sell or share your personal information</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>Secure connections (HTTPS) protect data transmission</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                <span>You can delete your data at any time</span>
              </li>
            </ul>
          </div>

          <div className="card bg-gray-900 text-white">
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <p className="mb-4 opacity-90">
              For questions about this tool or to schedule a professional consultation:
            </p>
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-2">Blooming Tree Financials</h3>
              <p className="text-sm opacity-90">
                Professional retirement and estate planning services
              </p>
              <button className="mt-4 bg-primary-600 hover:bg-primary-700 px-6 py-2 rounded transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500">
            <p>Last Updated: {new Date().toLocaleDateString()}</p>
            <p className="mt-2">
              © {new Date().getFullYear()} Blooming Tree Financials. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimersPage;
