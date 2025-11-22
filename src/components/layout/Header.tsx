import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks';

const Header = () => {
  const { progressPercentage, profile } = useAppSelector((state) => state.user);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-primary-600">
            Blooming Tree Financials
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <Link to="/flowchart" className="text-gray-700 hover:text-primary-600 transition-colors">
              Flowchart
            </Link>
            <Link to="/life-insurance" className="text-gray-700 hover:text-primary-600 transition-colors">
              Life Insurance
            </Link>
            <Link to="/annuities" className="text-gray-700 hover:text-primary-600 transition-colors">
              Annuities
            </Link>
            <Link to="/wills" className="text-gray-700 hover:text-primary-600 transition-colors">
              Wills
            </Link>
            <Link to="/trusts" className="text-gray-700 hover:text-primary-600 transition-colors">
              Trusts
            </Link>
            <Link to="/recommendations" className="text-gray-700 hover:text-primary-600 transition-colors">
              Recommendations
            </Link>
          </nav>

          {profile && (
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                Progress: {progressPercentage}%
              </div>
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
