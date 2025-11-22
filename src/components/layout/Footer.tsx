import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Blooming Tree Financials</h3>
            <p className="text-gray-400 text-sm">
              Your trusted partner in retirement and estate planning
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Planning Tools</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/life-insurance" className="text-gray-400 hover:text-white transition-colors">
                  Life Insurance
                </Link>
              </li>
              <li>
                <Link to="/annuities" className="text-gray-400 hover:text-white transition-colors">
                  Annuities
                </Link>
              </li>
              <li>
                <Link to="/wills" className="text-gray-400 hover:text-white transition-colors">
                  Wills
                </Link>
              </li>
              <li>
                <Link to="/trusts" className="text-gray-400 hover:text-white transition-colors">
                  Trusts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/flowchart" className="text-gray-400 hover:text-white transition-colors">
                  Planning Flowchart
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="text-gray-400 hover:text-white transition-colors">
                  Recommendations
                </Link>
              </li>
              <li>
                <Link to="/disclaimers" className="text-gray-400 hover:text-white transition-colors">
                  Disclaimers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400 text-sm mb-2">
              Schedule a consultation with our experts
            </p>
            <Link
              to="/onboarding"
              className="inline-block bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded text-sm transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p className="mb-2">
            © {new Date().getFullYear()} Blooming Tree Financials. All rights reserved.
          </p>
          <p className="text-xs">
            This tool provides educational information only and does not constitute
            financial, legal, or tax advice. Please consult qualified professionals.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
