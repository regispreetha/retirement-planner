import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '../hooks';
import { setUserProfile, setOnboardingComplete } from '../store/slices/userSlice';
import type { UserProfile, USState, MaritalStatus, RiskTolerance } from '../types';

const OnboardingPage = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const onSubmit = (data: any) => {
    if (step < 4) {
      setStep(step + 1);
      return;
    }

    const userProfile: UserProfile = {
      personal: {
        age: parseInt(data.age),
        maritalStatus: data.maritalStatus as MaritalStatus,
        dependents: parseInt(data.dependents),
        state: data.state as USState,
        income: parseFloat(data.income),
        netWorth: parseFloat(data.netWorth),
        riskTolerance: data.riskTolerance as RiskTolerance,
      },
      goals: {
        retirementAge: parseInt(data.retirementAge),
        incomeReplacement: parseFloat(data.incomeReplacement) / 100,
        legacyPlanning: data.legacyPlanning === 'yes',
        charitableGiving: data.charitableGiving === 'yes',
        businessSuccession: data.businessSuccession === 'yes',
      },
      currentCoverage: {
        lifeInsurance: {
          hasCoverage: data.hasLifeInsurance === 'yes',
          coverageAmount: data.hasLifeInsurance === 'yes' ? parseFloat(data.lifeInsuranceAmount) : undefined,
        },
        annuities: {
          hasAnnuity: data.hasAnnuity === 'yes',
        },
        retirement401k: {
          has401k: data.has401k === 'yes',
          balance: data.has401k === 'yes' ? parseFloat(data.balance401k) : undefined,
        },
        estatePlanning: {
          hasWill: data.hasWill === 'yes',
          hasTrust: data.hasTrust === 'yes',
        },
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    dispatch(setUserProfile(userProfile));
    dispatch(setOnboardingComplete(true));
    navigate('/flowchart');
  };

  const states: USState[] = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'DC'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="card">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome to Your Financial Journey</h1>
            <p className="text-gray-600">
              Let's gather some information to personalize your retirement planning experience
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-2 mx-1 rounded ${
                    s <= step ? 'bg-primary-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600 text-center">
              Step {step} of 4
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Personal Information</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">Age</label>
                  <input
                    type="number"
                    {...register('age', { required: true, min: 18, max: 100 })}
                    className="input-field"
                    placeholder="Enter your age"
                  />
                  {errors.age && <span className="text-red-500 text-sm">Please enter a valid age</span>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">State of Residence</label>
                  <select {...register('state', { required: true })} className="input-field">
                    <option value="">Select your state</option>
                    {states.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {errors.state && <span className="text-red-500 text-sm">Please select a state</span>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Marital Status</label>
                  <select {...register('maritalStatus', { required: true })} className="input-field">
                    <option value="">Select status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Number of Dependents</label>
                  <input
                    type="number"
                    {...register('dependents', { required: true, min: 0 })}
                    className="input-field"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Annual Income</label>
                  <input
                    type="number"
                    {...register('income', { required: true, min: 0 })}
                    className="input-field"
                    placeholder="75000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Estimated Net Worth</label>
                  <input
                    type="number"
                    {...register('netWorth', { required: true, min: 0 })}
                    className="input-field"
                    placeholder="250000"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Risk Tolerance & Goals */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Financial Goals</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">Risk Tolerance</label>
                  <select {...register('riskTolerance', { required: true })} className="input-field">
                    <option value="">Select your risk tolerance</option>
                    <option value="conservative">Conservative - Preserve capital</option>
                    <option value="moderate">Moderate - Balanced growth</option>
                    <option value="aggressive">Aggressive - Maximum growth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Desired Retirement Age</label>
                  <input
                    type="number"
                    {...register('retirementAge', { required: true, min: 50, max: 80 })}
                    className="input-field"
                    placeholder="65"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Income Replacement Goal (% of current income)
                  </label>
                  <input
                    type="number"
                    {...register('incomeReplacement', { required: true, min: 0, max: 100 })}
                    className="input-field"
                    placeholder="80"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Interested in Legacy Planning?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('legacyPlanning')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('legacyPlanning')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Interested in Charitable Giving?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('charitableGiving')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('charitableGiving')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Business Succession Planning Needed?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('businessSuccession')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('businessSuccession')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Current Coverage */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Current Coverage</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Do you have life insurance?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('hasLifeInsurance')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('hasLifeInsurance')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                {watch('hasLifeInsurance') === 'yes' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Coverage Amount</label>
                    <input
                      type="number"
                      {...register('lifeInsuranceAmount')}
                      className="input-field"
                      placeholder="500000"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Do you have any annuities?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('hasAnnuity')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('hasAnnuity')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Do you have a 401(k) or similar retirement account?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('has401k')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('has401k')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                {watch('has401k') === 'yes' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Current Balance</label>
                    <input
                      type="number"
                      {...register('balance401k')}
                      className="input-field"
                      placeholder="100000"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Estate Planning */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold mb-4">Estate Planning</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">Do you have a will?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('hasWill')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('hasWill')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Do you have any trusts?</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input type="radio" {...register('hasTrust')} value="yes" className="mr-2" />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input type="radio" {...register('hasTrust')} value="no" className="mr-2" />
                      No
                    </label>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">What's Next?</h3>
                  <p className="text-sm text-gray-700">
                    After completing this assessment, you'll be guided through our interactive
                    flowchart that will help you make informed decisions about life insurance,
                    annuities, wills, and trusts based on your specific situation and state laws.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-secondary"
                >
                  Previous
                </button>
              )}
              <button
                type="submit"
                className="btn-primary ml-auto"
              >
                {step === 4 ? 'Complete Assessment' : 'Next'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
