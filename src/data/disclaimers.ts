import type { LegalDisclaimer } from '../types';

export const legalDisclaimers: LegalDisclaimer[] = [
  {
    type: 'general',
    title: 'General Disclaimer',
    content: `This tool provides educational information only and is not intended to provide specific financial, investment, tax, legal, accounting, or other professional advice. The information presented is general in nature and may not be applicable to your specific circumstances. Before making any financial decisions, you should consult with qualified professionals who can provide personalized advice based on your individual situation.

Blooming Tree Financials does not guarantee the accuracy, completeness, or timeliness of the information provided. The tools, calculators, and recommendations are based on general assumptions and may not reflect your actual results.`,
    required: true,
  },
  {
    type: 'insurance',
    title: 'Insurance Products Disclaimer',
    content: `Insurance products and availability vary by state and insurance carrier. The premium estimates provided by this tool are approximations only and are not guaranteed rates. Actual premiums will depend on numerous factors including but not limited to: age, health status, tobacco use, driving record, occupation, hobbies, family medical history, and the specific insurance carrier's underwriting guidelines.

All insurance applications are subject to underwriting approval. Not all applicants will qualify for coverage, and some may be offered coverage at different rates than estimated. The insurance products described may not be available in all states. State insurance regulations vary, and some product features may be restricted or unavailable in certain jurisdictions.

This tool does not constitute an offer to sell or a solicitation to buy any insurance product. All insurance products must be purchased through a licensed insurance agent or broker.`,
    required: true,
  },
  {
    type: 'tax',
    title: 'Tax Planning Disclaimer',
    content: `Tax information provided is general in nature and based on current federal and state tax laws as of 2024. Tax laws are subject to change and may be modified retroactively. The tax implications discussed may not apply to your specific situation.

State and local tax laws vary significantly across jurisdictions. Estate tax exemptions, inheritance tax rates, and income tax treatment of retirement accounts and annuities differ by state. The information provided should not be relied upon for tax planning purposes without verification with a qualified tax professional.

This tool does not provide tax advice. You should consult with a certified public accountant (CPA), enrolled agent, or tax attorney regarding your specific tax situation. Blooming Tree Financials does not provide tax preparation or tax planning services.`,
    required: true,
  },
  {
    type: 'legal',
    title: 'Estate Planning and Legal Disclaimer',
    content: `Estate planning requires professional legal advice. The information provided about wills, trusts, probate, and estate planning is for educational purposes only and does not constitute legal advice. This tool cannot and does not create attorney-client relationships.

State laws governing wills, trusts, probate, property rights, and estate administration vary significantly. The legal requirements for valid wills and trusts differ by jurisdiction. Community property states have different rules than common law states. Probate procedures and requirements are state-specific.

You must consult with a licensed attorney in your state to create valid estate planning documents. DIY or online estate planning documents may not be valid in your jurisdiction or may not address your specific needs. Improper estate planning can result in unintended consequences, family disputes, tax liabilities, and costly legal proceedings.

Blooming Tree Financials does not provide legal services or legal advice. All estate planning should be done in consultation with qualified legal professionals.`,
    required: true,
  },
  {
    type: 'investment',
    title: 'Investment and Annuity Disclaimer',
    content: `Investment products, including variable annuities, are subject to market risk and may lose value. Past performance is not indicative of future results. Projections and hypothetical scenarios are based on assumptions that may not materialize.

Annuities are complex financial products with various features, benefits, and limitations. Fixed annuities offer guaranteed returns but may not keep pace with inflation. Variable annuities offer growth potential but come with market risk. Indexed annuities have caps, participation rates, and other limitations that affect returns.

Annuities often have surrender charges for early withdrawal, typically lasting 5-10 years. Withdrawals before age 59½ may be subject to a 10% IRS penalty in addition to ordinary income tax. Annuity income payments are subject to income tax.

The income projections provided by this tool are estimates only and are not guaranteed. Actual annuity payouts will depend on the specific product, insurance company, current interest rates, your age, gender (where permitted), and other factors. Some features like guaranteed lifetime withdrawal benefits may require additional fees.

This tool does not provide investment advice. You should consult with a licensed financial advisor or registered investment advisor regarding investment decisions. All securities and investment products are subject to regulatory requirements and may not be suitable for all investors.`,
    required: true,
  },
];

export const stateSpecificWarnings: Record<string, string[]> = {
  CA: [
    'California has complex probate procedures and high probate costs. Living trusts are highly recommended.',
    'Community property laws significantly affect estate planning for married couples.',
  ],
  NY: [
    'New York has a state estate tax with a cliff effect. Estates slightly over the exemption may face high tax rates.',
    'New York probate can be time-consuming and expensive.',
  ],
  FL: [
    'Florida offers strong homestead protection and asset protection benefits.',
    'No state income tax makes Florida attractive for retirement planning.',
  ],
  TX: [
    'Texas is a community property state with unique spousal property rights.',
    'No state income tax benefits retirement income planning.',
  ],
  IL: [
    'Illinois has a state estate tax with a lower exemption than the federal exemption.',
    'Illinois probate can be complex and lengthy.',
  ],
  PA: [
    'Pennsylvania has an inheritance tax that applies to most beneficiaries except spouses.',
    'Inheritance tax rates vary based on relationship to the deceased.',
  ],
  NJ: [
    'New Jersey has an inheritance tax (though no estate tax as of 2018).',
    'Inheritance tax applies to most beneficiaries except spouses and certain close relatives.',
  ],
  MA: [
    'Massachusetts has one of the lowest estate tax exemptions in the nation ($2 million).',
    'Estate tax planning is critical for even moderate estates.',
  ],
  WA: [
    'Washington state has an estate tax and is a community property state.',
    'No state income tax but estate tax applies to estates over $2.193 million.',
  ],
  NV: [
    'Nevada is one of the premier trust jurisdictions in the United States.',
    'No state income tax and strong asset protection laws.',
  ],
  SD: [
    'South Dakota is considered the top trust jurisdiction for dynasty trusts.',
    'No state income tax and perpetual trust laws allow multi-generational planning.',
  ],
  AK: [
    'Alaska offers strong asset protection through domestic asset protection trusts.',
    'No state income tax and favorable trust laws.',
  ],
};

export const getDisclaimersByType = (
  type: LegalDisclaimer['type']
): LegalDisclaimer | undefined => {
  return legalDisclaimers.find((d) => d.type === type);
};

export const getAllRequiredDisclaimers = (): LegalDisclaimer[] => {
  return legalDisclaimers.filter((d) => d.required);
};

export const getStateWarnings = (state: string): string[] => {
  return stateSpecificWarnings[state] || [];
};
