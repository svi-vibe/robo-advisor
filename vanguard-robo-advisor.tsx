import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign, PieChart, Info } from 'lucide-react';

const VanguardRoboAdvisor = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    state: '',
    investmentGoal: '',
    riskTolerance: '',
    timeHorizon: '',
    taxableAccount: true
  });
  const [recommendations, setRecommendations] = useState(null);

  const usStates = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 
    'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 
    'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 
    'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 
    'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 
    'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 
    'Wisconsin', 'Wyoming'
  ];

  const calculateAllocation = () => {
    const age = parseInt(formData.age);
    const { riskTolerance, investmentGoal, timeHorizon } = formData;
    
    // Base allocation using age-based rule (120 - age for stocks)
    let stocksBase = Math.max(20, Math.min(100, 120 - age));
    
    // Adjust based on risk tolerance
    if (riskTolerance === 'conservative') stocksBase -= 20;
    if (riskTolerance === 'moderate') stocksBase -= 10;
    if (riskTolerance === 'aggressive') stocksBase += 10;
    
    // Adjust based on time horizon
    if (timeHorizon === 'short') stocksBase -= 15;
    if (timeHorizon === 'long') stocksBase += 10;
    
    // Adjust based on goal
    if (investmentGoal === 'income') stocksBase -= 15;
    if (investmentGoal === 'growth') stocksBase += 10;
    
    // Ensure allocation stays within bounds
    const stocks = Math.max(20, Math.min(100, stocksBase));
    const bonds = 100 - stocks;
    
    return { stocks, bonds };
  };

  const generateRecommendations = () => {
    const { stocks, bonds } = calculateAllocation();
    const { state, investmentGoal, taxableAccount } = formData;
    
    const recommendations = {
      allocation: { stocks, bonds },
      etfs: [],
      mutualFunds: [],
      municipalBonds: [],
      taxFreeIncome: [],
      moneyMarket: []
    };

    // Core ETF recommendations
    if (stocks > 0) {
      recommendations.etfs.push({
        ticker: 'VTI',
        name: 'Vanguard Total Stock Market ETF',
        allocation: Math.round(stocks * 0.7),
        expenseRatio: '0.03%',
        description: 'Broad US stock market exposure with 3,700+ holdings',
        type: 'US Stocks',
        performance: {
          '1year': '14.9%',
          '5year': '14.8%',
          '10year': '14.0%',
          'dividendYield': '1.3%'
        }
      });
      
      recommendations.etfs.push({
        ticker: 'VXUS',
        name: 'Vanguard Total International Stock ETF',
        allocation: Math.round(stocks * 0.3),
        expenseRatio: '0.05%',
        description: 'International diversification with 8,500+ global stocks',
        type: 'International Stocks',
        performance: {
          '1year': '29.1%',
          '5year': '9.3%',
          '10year': '8.1%',
          'dividendYield': '3.4%'
        }
      });
    }

    if (bonds > 0) {
      if (taxableAccount) {
        recommendations.etfs.push({
          ticker: 'BND',
          name: 'Vanguard Total Bond Market ETF',
          allocation: Math.round(bonds * 0.5),
          expenseRatio: '0.03%',
          description: 'Broad US investment-grade bond exposure',
          type: 'Bonds',
          performance: {
            '1year': '4.2%',
            '5year': '0.8%',
            '10year': '1.8%',
            'dividendYield': '3.5%'
          }
        });
        
        // Add municipal bonds for tax efficiency in taxable accounts
        recommendations.etfs.push({
          ticker: 'VTEB',
          name: 'Vanguard Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.5),
          expenseRatio: '0.05%',
          description: 'Tax-free municipal bond income for taxable accounts',
          type: 'Municipal Bonds',
          performance: {
            '1year': '0.3%',
            '5year': '0.6%',
            '10year': '2.1%',
            'dividendYield': '3.2%'
          }
        });
      } else {
        recommendations.etfs.push({
          ticker: 'BND',
          name: 'Vanguard Total Bond Market ETF',
          allocation: bonds,
          expenseRatio: '0.03%',
          description: 'Comprehensive US bond market exposure',
          type: 'Bonds',
          performance: {
            '1year': '4.2%',
            '5year': '0.8%',
            '10year': '1.8%',
            'dividendYield': '3.5%'
          }
        });
      }
    }

    // Mutual Fund alternatives
    recommendations.mutualFunds = [
      {
        ticker: 'VTSAX',
        name: 'Vanguard Total Stock Market Index Fund Admiral',
        allocation: Math.round(stocks * 0.7),
        expenseRatio: '0.04%',
        minimum: '$3,000',
        description: 'Mutual fund alternative to VTI',
        type: 'US Stocks'
      },
      {
        ticker: 'VTIAX',
        name: 'Vanguard Total International Stock Index Fund Admiral',
        allocation: Math.round(stocks * 0.3),
        expenseRatio: '0.11%',
        minimum: '$3,000',
        description: 'Mutual fund alternative to VXUS',
        type: 'International Stocks'
      },
      {
        ticker: 'VBTLX',
        name: 'Vanguard Total Bond Market Index Fund Admiral',
        allocation: bonds,
        expenseRatio: '0.05%',
        minimum: '$3,000',
        description: 'Mutual fund alternative to BND',
        type: 'Bonds'
      }
    ];

    // Money Market recommendations
    recommendations.moneyMarket = [
      {
        ticker: 'VMFXX',
        name: 'Vanguard Federal Money Market Fund',
        yield: '~4.1%',
        expenseRatio: '0.11%',
        minimum: '$3,000',
        description: 'Government securities for emergency fund or short-term savings',
        taxable: true
      }
    ];

    // Add state-specific municipal money market if applicable
    if (taxableAccount) {
      if (state === 'California') {
        recommendations.moneyMarket.push({
          ticker: 'VCTXX',
          name: 'Vanguard California Municipal Money Market Fund',
          yield: '~2.2%',
          expenseRatio: '0.12%',
          minimum: '$3,000',
          description: 'Tax-free at federal and California state level',
          taxable: false
        });
      } else if (state === 'New York') {
        recommendations.moneyMarket.push({
          ticker: 'VYFXX',
          name: 'Vanguard New York Municipal Money Market Fund',
          yield: '~2.6%',
          expenseRatio: '0.11%',
          minimum: '$3,000',
          description: 'Tax-free at federal and New York state level',
          taxable: false
        });
      } else {
        recommendations.moneyMarket.push({
          ticker: 'VMSXX',
          name: 'Vanguard Municipal Money Market Fund',
          yield: '~2.7%',
          expenseRatio: '0.11%',
          minimum: '$3,000',
          description: 'Tax-free at federal level',
          taxable: false
        });
      }
    }

    // Add income-focused recommendations if goal is income
    if (investmentGoal === 'income') {
      recommendations.etfs.push({
        ticker: 'VYM',
        name: 'Vanguard High Dividend Yield ETF',
        allocation: 15,
        expenseRatio: '0.06%',
        description: 'Focus on high-dividend US stocks for income generation',
        type: 'Dividend Stocks',
        performance: {
          '1year': '13.0%',
          '5year': '15.1%',
          '10year': '11.0%',
          'dividendYield': '2.7%'
        }
      });
    }

    // Municipal Bond ETF recommendations for taxable accounts
    if (taxableAccount && bonds > 0) {
      // Federal tax-free ETFs (all states)
      recommendations.municipalBonds = [
        {
          ticker: 'VTEB',
          name: 'Vanguard Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.4),
          expenseRatio: '0.05%',
          yield: '~3.2%',
          duration: '6.4 years',
          description: 'Broad exposure to investment-grade US municipal bonds',
          type: 'National Munis',
          taxBenefit: 'Federal tax-free',
          performance: {
            '1year': '0.3%',
            '5year': '0.6%',
            '10year': '2.1%',
            'taxEquivYield': '4.5% (32% bracket)'
          }
        },
        {
          ticker: 'VTES',
          name: 'Vanguard Short-Term Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.2),
          expenseRatio: '0.05%',
          yield: '~2.8%',
          duration: '2.1 years',
          description: 'Short-term municipal bonds with lower interest rate sensitivity',
          type: 'Short-Term Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VTEI',
          name: 'Vanguard Intermediate-Term Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.3),
          expenseRatio: '0.05%',
          yield: '~3.0%',
          duration: '4.8 years',
          description: 'Intermediate-term municipal bonds balancing yield and stability',
          type: 'Intermediate Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VTEL',
          name: 'Vanguard Long-Term Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.2),
          expenseRatio: '0.09%',
          yield: '~3.5%',
          duration: '10+ years',
          description: 'Long-term municipal bonds for higher income potential (higher duration risk)',
          type: 'Long-Term Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VCRM',
          name: 'Vanguard Core Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.35),
          expenseRatio: '0.12%',
          yield: '~3.3%',
          duration: '6.5 years',
          description: 'Actively managed municipal bonds for potential outperformance',
          type: 'Active Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VSDM',
          name: 'Vanguard Short Duration Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.2),
          expenseRatio: '0.12%',
          yield: '~2.9%',
          duration: '2.5 years',
          description: 'Actively managed short-term munis with lower volatility',
          type: 'Active Short Munis',
          taxBenefit: 'Federal tax-free'
        }
      ];

      // Add state-specific muni bond ETFs (double tax-free for state residents)
      const stateSpecificETFs = {
        'California': {
          ticker: 'VTEC',
          name: 'Vanguard California Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.4),
          expenseRatio: '0.09%',
          yield: '~3.0%',
          duration: '6.2 years',
          description: 'California municipal bonds - exempt from both federal and CA state income tax',
          type: 'CA State Munis',
          taxBenefit: 'Federal + CA state tax-free'
        },
        'New York': {
          ticker: 'MUNY',
          name: 'Vanguard New York Tax-Exempt Bond ETF',
          allocation: Math.round(bonds * 0.4),
          expenseRatio: '0.09%',
          yield: '~2.9%',
          duration: '6.0 years',
          description: 'New York municipal bonds - exempt from both federal and NY state income tax',
          type: 'NY State Munis',
          taxBenefit: 'Federal + NY state tax-free'
        }
      };

      if (stateSpecificETFs[state]) {
        recommendations.municipalBonds.push(stateSpecificETFs[state]);
      }
    }

    // Tax-Free Income Mutual Funds for taxable accounts
    if (taxableAccount && bonds > 0) {
      // Federal tax-free mutual funds (all states)
      recommendations.taxFreeIncome = [
        {
          ticker: 'VWITX',
          name: 'Vanguard Intermediate-Term Tax-Exempt Fund',
          allocation: Math.round(bonds * 0.35),
          expenseRatio: '0.17%',
          yield: '~3.0%',
          minimum: '$3,000',
          description: 'Intermediate-term municipal bonds, ideal for core tax-free income',
          type: 'Intermediate Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VWLTX',
          name: 'Vanguard Long-Term Tax-Exempt Fund',
          allocation: Math.round(bonds * 0.25),
          expenseRatio: '0.17%',
          yield: '~3.6%',
          minimum: '$3,000',
          description: 'Long-term municipal bonds for maximum tax-free income',
          type: 'Long-Term Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VWSTX',
          name: 'Vanguard Ultra-Short-Term Tax-Exempt Fund',
          allocation: Math.round(bonds * 0.15),
          expenseRatio: '0.17%',
          yield: '~2.5%',
          minimum: '$3,000',
          description: 'Ultra-short duration for minimal interest rate risk',
          type: 'Ultra-Short Munis',
          taxBenefit: 'Federal tax-free'
        },
        {
          ticker: 'VWAHX',
          name: 'Vanguard High-Yield Tax-Exempt Fund',
          allocation: Math.round(bonds * 0.25),
          expenseRatio: '0.17%',
          yield: '~3.8%',
          minimum: '$3,000',
          description: 'Higher-yielding municipal bonds with slightly more credit risk',
          type: 'High-Yield Munis',
          taxBenefit: 'Federal tax-free'
        }
      ];

      // State-specific mutual funds (double tax-free for state residents)
      const stateSpecificFunds = {
        'California': [
          {
            ticker: 'VCADX',
            name: 'Vanguard California Intermediate-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.9%',
            minimum: '$3,000',
            description: 'California intermediate-term munis - exempt from federal and CA state tax',
            type: 'CA State Munis',
            taxBenefit: 'Federal + CA state tax-free'
          },
          {
            ticker: 'VCITX',
            name: 'Vanguard California Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.3),
            expenseRatio: '0.17%',
            yield: '~3.1%',
            minimum: '$3,000',
            description: 'California long-term munis for higher tax-free income',
            type: 'CA State Munis',
            taxBenefit: 'Federal + CA state tax-free'
          }
        ],
        'New York': [
          {
            ticker: 'VNYTX',
            name: 'Vanguard New York Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~3.2%',
            minimum: '$3,000',
            description: 'New York long-term munis - exempt from federal and NY state tax',
            type: 'NY State Munis',
            taxBenefit: 'Federal + NY state tax-free'
          }
        ],
        'New Jersey': [
          {
            ticker: 'VNJTX',
            name: 'Vanguard New Jersey Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~3.0%',
            minimum: '$3,000',
            description: 'New Jersey long-term munis - exempt from federal and NJ state tax',
            type: 'NJ State Munis',
            taxBenefit: 'Federal + NJ state tax-free'
          }
        ],
        'Pennsylvania': [
          {
            ticker: 'VPAIX',
            name: 'Vanguard Pennsylvania Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~3.1%',
            minimum: '$3,000',
            description: 'Pennsylvania long-term munis - exempt from federal and PA state tax',
            type: 'PA State Munis',
            taxBenefit: 'Federal + PA state tax-free'
          }
        ],
        'Ohio': [
          {
            ticker: 'VOHIX',
            name: 'Vanguard Ohio Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~3.0%',
            minimum: '$3,000',
            description: 'Ohio long-term munis - exempt from federal and OH state tax',
            type: 'OH State Munis',
            taxBenefit: 'Federal + OH state tax-free'
          }
        ],
        'Massachusetts': [
          {
            ticker: 'VMATX',
            name: 'Vanguard Massachusetts Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.9%',
            minimum: '$3,000',
            description: 'Massachusetts munis - exempt from federal and MA state tax',
            type: 'MA State Munis',
            taxBenefit: 'Federal + MA state tax-free'
          }
        ],
        'Connecticut': [
          {
            ticker: 'VCNXX',
            name: 'Vanguard Connecticut Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.8%',
            minimum: '$3,000',
            description: 'Connecticut long-term munis - exempt from federal and CT state tax',
            type: 'CT State Munis',
            taxBenefit: 'Federal + CT state tax-free'
          }
        ],
        'Maryland': [
          {
            ticker: 'VMDLX',
            name: 'Vanguard Maryland Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.9%',
            minimum: '$3,000',
            description: 'Maryland long-term munis - exempt from federal and MD state tax',
            type: 'MD State Munis',
            taxBenefit: 'Federal + MD state tax-free'
          }
        ],
        'Minnesota': [
          {
            ticker: 'VMSUX',
            name: 'Vanguard Minnesota Long-Term Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.7%',
            minimum: '$3,000',
            description: 'Minnesota long-term munis - exempt from federal and MN state tax',
            type: 'MN State Munis',
            taxBenefit: 'Federal + MN state tax-free'
          }
        ],
        'Georgia': [
          {
            ticker: 'VGAIX',
            name: 'Vanguard Georgia Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.8%',
            minimum: '$3,000',
            description: 'Georgia munis - exempt from federal and GA state tax',
            type: 'GA State Munis',
            taxBenefit: 'Federal + GA state tax-free'
          }
        ],
        'Oregon': [
          {
            ticker: 'VORPX',
            name: 'Vanguard Oregon Tax-Exempt Fund',
            allocation: Math.round(bonds * 0.4),
            expenseRatio: '0.17%',
            yield: '~2.7%',
            minimum: '$3,000',
            description: 'Oregon munis - exempt from federal and OR state tax',
            type: 'OR State Munis',
            taxBenefit: 'Federal + OR state tax-free'
          }
        ]
      };

      if (stateSpecificFunds[state]) {
        recommendations.taxFreeIncome = [...recommendations.taxFreeIncome, ...stateSpecificFunds[state]];
      }
    }

    setRecommendations(recommendations);
    setStep(3);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setStep(1);
    setFormData({
      age: '',
      state: '',
      investmentGoal: '',
      riskTolerance: '',
      timeHorizon: '',
      taxableAccount: true
    });
    setRecommendations(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Vanguard Robo Advisor</h1>
          </div>
          <p className="text-gray-600 text-lg">Personalized portfolio recommendations for US investors</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-md mx-auto mt-2">
            <span className="text-sm text-gray-600">Personal Info</span>
            <span className="text-sm text-gray-600">Goals & Risk</span>
            <span className="text-sm text-gray-600">Portfolio</span>
          </div>
        </div>

        {/* Step 1: Personal Information */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell us about yourself</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What is your age?
                </label>
                <input
                  type="number"
                  min="18"
                  max="100"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your age"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Which state do you live in?
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="">Select your state</option>
                  {usStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Account Type
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.taxableAccount === true}
                      onChange={() => handleInputChange('taxableAccount', true)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-900">Taxable Brokerage Account</span>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.taxableAccount === false}
                      onChange={() => handleInputChange('taxableAccount', false)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-900">Tax-Advantaged (IRA, 401k, etc.)</span>
                  </label>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!formData.age || !formData.state}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Investment Goals and Risk */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Investment preferences</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Primary Investment Goal
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.investmentGoal === 'growth'}
                      onChange={() => handleInputChange('investmentGoal', 'growth')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <div className="font-semibold text-gray-900">Growth</div>
                      <div className="text-sm text-gray-600">Maximize long-term capital appreciation</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.investmentGoal === 'balanced'}
                      onChange={() => handleInputChange('investmentGoal', 'balanced')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <div className="font-semibold text-gray-900">Balanced</div>
                      <div className="text-sm text-gray-600">Mix of growth and income</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.investmentGoal === 'income'}
                      onChange={() => handleInputChange('investmentGoal', 'income')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <div className="font-semibold text-gray-900">Income</div>
                      <div className="text-sm text-gray-600">Generate regular dividend income</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Risk Tolerance
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.riskTolerance === 'conservative'}
                      onChange={() => handleInputChange('riskTolerance', 'conservative')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <div className="font-semibold text-gray-900">Conservative</div>
                      <div className="text-sm text-gray-600">Minimize volatility, preserve capital</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.riskTolerance === 'moderate'}
                      onChange={() => handleInputChange('riskTolerance', 'moderate')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <div className="font-semibold text-gray-900">Moderate</div>
                      <div className="text-sm text-gray-600">Balance between risk and return</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.riskTolerance === 'aggressive'}
                      onChange={() => handleInputChange('riskTolerance', 'aggressive')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <div className="ml-3">
                      <div className="font-semibold text-gray-900">Aggressive</div>
                      <div className="text-sm text-gray-600">Accept higher volatility for potential gains</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Investment Time Horizon
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.timeHorizon === 'short'}
                      onChange={() => handleInputChange('timeHorizon', 'short')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-900">Short-term (1-5 years)</span>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.timeHorizon === 'medium'}
                      onChange={() => handleInputChange('timeHorizon', 'medium')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-900">Medium-term (5-10 years)</span>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500">
                    <input
                      type="radio"
                      checked={formData.timeHorizon === 'long'}
                      onChange={() => handleInputChange('timeHorizon', 'long')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-900">Long-term (10+ years)</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={generateRecommendations}
                  disabled={!formData.investmentGoal || !formData.riskTolerance || !formData.timeHorizon}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Get Recommendations
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Recommendations */}
        {step === 3 && recommendations && (
          <div className="space-y-6">
            {/* Allocation Summary */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <PieChart className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Your Recommended Allocation</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <div className="text-sm font-semibold text-blue-600 mb-2">STOCKS</div>
                  <div className="text-4xl font-bold text-blue-900">{recommendations.allocation.stocks}%</div>
                  <div className="text-sm text-gray-600 mt-2">Growth potential with higher volatility</div>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <div className="text-sm font-semibold text-green-600 mb-2">BONDS</div>
                  <div className="text-4xl font-bold text-green-900">{recommendations.allocation.bonds}%</div>
                  <div className="text-sm text-gray-600 mt-2">Stability and income generation</div>
                </div>
              </div>

              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600"
                  style={{ width: `${recommendations.allocation.stocks}%` }}
                />
              </div>
            </div>

            {/* ETF Recommendations */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Recommended ETFs (Tax-Efficient)</h2>
              </div>
              
              <div className="space-y-4">
                {recommendations.etfs.map((fund, idx) => (
                  <div key={idx} className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                            {fund.allocation}%
                          </span>
                        </div>
                        <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Expense Ratio</div>
                        <div className="text-lg font-bold text-green-600">{fund.expenseRatio}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">{fund.description}</div>
                    <div className="mt-2">
                      <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {fund.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mutual Fund Alternatives */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Mutual Fund Alternatives</h2>
              </div>
              
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 rounded">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-900">
                    Mutual funds require minimum investments but allow automatic investing and are ideal for IRA accounts.
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {recommendations.mutualFunds.map((fund, idx) => (
                  <div key={idx} className="border-2 border-gray-200 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                            {fund.allocation}%
                          </span>
                        </div>
                        <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Min. Investment</div>
                        <div className="text-lg font-bold text-gray-900">{fund.minimum}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">{fund.description}</div>
                    <div className="mt-2 flex items-center gap-4">
                      <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {fund.type}
                      </span>
                      <span className="text-sm text-green-600 font-semibold">
                        {fund.expenseRatio} expense ratio
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Municipal Bond ETFs Section - Only for taxable accounts */}
            {recommendations.municipalBonds && recommendations.municipalBonds.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-8 h-8 text-green-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Municipal Bond ETFs (Tax-Free Income)</h2>
                </div>
                
                <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-6 rounded">
                  <div className="flex items-start gap-2">
                    <Info className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-green-900">
                      <strong>Municipal bonds provide tax-free income at the federal level.</strong> Income from state-specific munis is also exempt from state taxes for residents of that state (double tax-free). These are ideal for investors in higher tax brackets with taxable accounts.
                    </div>
                  </div>
                </div>

                {/* Federal Tax-Free ETFs */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">FEDERAL TAX-FREE</span>
                    National Municipal Bond ETFs
                  </h3>
                  <div className="space-y-4">
                    {recommendations.municipalBonds.filter(f => f.taxBenefit === 'Federal tax-free').map((fund, idx) => (
                      <div key={idx} className="border-2 border-gray-200 rounded-xl p-6 hover:border-green-500 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-3">
                              <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                {fund.allocation}%
                              </span>
                            </div>
                            <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Yield</div>
                            <div className="text-lg font-bold text-green-600">{fund.yield}</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mb-2">{fund.description}</div>
                        {fund.performance && (
                          <div className="bg-gray-50 rounded-lg p-3 mb-2">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                              {fund.performance['1year'] && (
                                <div>
                                  <div className="text-gray-500">1-Year Return</div>
                                  <div className="font-bold text-green-600">{fund.performance['1year']}</div>
                                </div>
                              )}
                              {fund.performance['5year'] && (
                                <div>
                                  <div className="text-gray-500">5-Year Avg</div>
                                  <div className="font-bold text-blue-600">{fund.performance['5year']}</div>
                                </div>
                              )}
                              {fund.performance['10year'] && (
                                <div>
                                  <div className="text-gray-500">10-Year Avg</div>
                                  <div className="font-bold text-blue-600">{fund.performance['10year']}</div>
                                </div>
                              )}
                              {fund.performance.taxEquivYield && (
                                <div>
                                  <div className="text-gray-500">Tax-Equiv Yield</div>
                                  <div className="font-bold text-green-600">{fund.performance.taxEquivYield}</div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        <div className="flex items-center gap-4 flex-wrap">
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {fund.type}
                          </span>
                          <span className="text-sm text-gray-600">
                            Duration: <span className="font-semibold">{fund.duration}</span>
                          </span>
                          <span className="text-sm text-green-600 font-semibold">
                            {fund.expenseRatio} expense ratio
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* State-Specific Tax-Free ETFs */}
                {recommendations.municipalBonds.some(f => f.taxBenefit.includes('state')) && (
                  <div>
                    <h3 className="text-lg font-semibold text-green-900 mb-3 flex items-center gap-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">DOUBLE TAX-FREE</span>
                      {state}-Specific Municipal Bond ETFs
                    </h3>
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 mb-4 rounded">
                      <p className="text-sm text-yellow-900">
                        <strong>Extra benefit for {state} residents:</strong> These bonds are exempt from both federal income tax AND {state} state income tax, maximizing your after-tax returns.
                      </p>
                    </div>
                    <div className="space-y-4">
                      {recommendations.municipalBonds.filter(f => f.taxBenefit.includes('state')).map((fund, idx) => (
                        <div key={idx} className="border-2 border-green-200 rounded-xl p-6 hover:border-green-500 transition-colors bg-green-50">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="flex items-center gap-3">
                                <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                  DOUBLE TAX-FREE
                                </span>
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                  {fund.allocation}%
                                </span>
                              </div>
                              <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-gray-500">Yield</div>
                              <div className="text-lg font-bold text-green-600">{fund.yield}</div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-600 mb-2">{fund.description}</div>
                          {fund.performance && (
                            <div className="bg-green-50 rounded-lg p-3 mb-2 border border-green-200">
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                                {fund.performance['1year'] && (
                                  <div>
                                    <div className="text-gray-500">1-Year Return</div>
                                    <div className="font-bold text-green-600">{fund.performance['1year']}</div>
                                  </div>
                                )}
                                {fund.performance['5year'] && (
                                  <div>
                                    <div className="text-gray-500">5-Year Avg</div>
                                    <div className="font-bold text-blue-600">{fund.performance['5year']}</div>
                                  </div>
                                )}
                                {fund.performance['10year'] && (
                                  <div>
                                    <div className="text-gray-500">10-Year Avg</div>
                                    <div className="font-bold text-blue-600">{fund.performance['10year']}</div>
                                  </div>
                                )}
                                {fund.performance.taxEquivYield && (
                                  <div>
                                    <div className="text-gray-500">Tax-Equiv Yield</div>
                                    <div className="font-bold text-green-600">{fund.performance.taxEquivYield}</div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                          <div className="flex items-center gap-4 flex-wrap">
                            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {fund.type}
                            </span>
                            <span className="text-sm text-gray-600">
                              Duration: <span className="font-semibold">{fund.duration}</span>
                            </span>
                            <span className="text-sm text-green-600 font-semibold">
                              {fund.expenseRatio} expense ratio
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tax-Free Income Mutual Funds Section - Only for taxable accounts */}
            {recommendations.taxFreeIncome && recommendations.taxFreeIncome.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <DollarSign className="w-8 h-8 text-green-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Tax-Free Income Mutual Funds</h2>
                </div>
                
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 rounded">
                  <div className="flex items-start gap-2">
                    <Info className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-yellow-900">
                      <strong>Mutual fund alternatives for tax-free income.</strong> These require minimum investments but offer automatic investing and dividend reinvestment. Perfect for building a tax-free income stream in taxable accounts.
                    </div>
                  </div>
                </div>

                {/* Federal Tax-Free Mutual Funds */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">FEDERAL TAX-FREE</span>
                    National Municipal Bond Mutual Funds
                  </h3>
                  <div className="space-y-4">
                    {recommendations.taxFreeIncome.filter(f => f.taxBenefit === 'Federal tax-free').map((fund, idx) => (
                      <div key={idx} className="border-2 border-gray-200 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-3">
                              <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                {fund.allocation}%
                              </span>
                            </div>
                            <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Yield</div>
                            <div className="text-lg font-bold text-green-600">{fund.yield}</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mb-2">{fund.description}</div>
                        <div className="flex items-center gap-4 flex-wrap">
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {fund.type}
                          </span>
                          <span className="text-sm text-gray-600">
                            Min: <span className="font-semibold">{fund.minimum}</span>
                          </span>
                          <span className="text-sm text-green-600 font-semibold">
                            {fund.expenseRatio} expense ratio
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* State-Specific Tax-Free Mutual Funds */}
                {recommendations.taxFreeIncome.some(f => f.taxBenefit && f.taxBenefit.includes('state')) && (
                  <div>
                    <h3 className="text-lg font-semibold text-green-900 mb-3 flex items-center gap-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">DOUBLE TAX-FREE</span>
                      {state}-Specific Municipal Bond Mutual Funds
                    </h3>
                    <div className="bg-green-50 border-l-4 border-green-500 p-3 mb-4 rounded">
                      <p className="text-sm text-green-900">
                        <strong>Maximum tax savings for {state} residents:</strong> Income from these funds is exempt from both federal AND {state} state income tax. This can significantly increase your after-tax returns compared to national muni funds.
                      </p>
                    </div>
                    <div className="space-y-4">
                      {recommendations.taxFreeIncome.filter(f => f.taxBenefit && f.taxBenefit.includes('state')).map((fund, idx) => (
                        <div key={idx} className="border-2 border-green-200 rounded-xl p-6 bg-green-50">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="flex items-center gap-3">
                                <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                  DOUBLE TAX-FREE
                                </span>
                                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                                  {fund.allocation}%
                                </span>
                              </div>
                              <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-gray-500">Yield</div>
                              <div className="text-lg font-bold text-green-600">{fund.yield}</div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-600 mb-2">{fund.description}</div>
                          <div className="flex items-center gap-4 flex-wrap">
                            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {fund.type}
                            </span>
                            <span className="text-sm text-gray-600">
                              Min: <span className="font-semibold">{fund.minimum}</span>
                            </span>
                            <span className="text-sm text-green-600 font-semibold">
                              {fund.expenseRatio} expense ratio
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Money Market Funds */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Money Market Funds</h2>
              </div>
              
              <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-6 rounded">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-green-900">
                    For emergency funds and short-term savings. Money market funds maintain a stable $1 NAV and provide liquidity.
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {recommendations.moneyMarket.map((fund, idx) => (
                  <div key={idx} className="border-2 border-gray-200 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="text-xl font-bold text-gray-900">{fund.ticker}</span>
                          {!fund.taxable && (
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                              TAX-FREE
                            </span>
                          )}
                        </div>
                        <div className="text-gray-700 font-medium mt-1">{fund.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">7-Day Yield</div>
                        <div className="text-lg font-bold text-blue-600">{fund.yield}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">{fund.description}</div>
                    <div className="mt-2 flex items-center gap-4">
                      <span className="text-sm text-gray-600">
                        Min: <span className="font-semibold">{fund.minimum}</span>
                      </span>
                      <span className="text-sm text-green-600 font-semibold">
                        {fund.expenseRatio} expense ratio
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tax Efficiency Tips */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Info className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Tax-Efficient Strategy Tips</h2>
              </div>
              
              <div className="space-y-4">
                {formData.taxableAccount ? (
                  <>
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                      <h3 className="font-semibold text-gray-900 mb-2">For Taxable Accounts:</h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• <strong>Municipal bonds are your best friend</strong> - Income is federally tax-free and state tax-free for in-state bonds</li>
                        <li>• ETFs are generally more tax-efficient than mutual funds due to their unique structure</li>
                        <li>• Consider state-specific municipal bonds if you live in a high-tax state like CA, NY, NJ, PA, or OH</li>
                        <li>• Tax-loss harvesting with ETFs can offset gains and reduce your tax burden</li>
                        <li>• Hold tax-inefficient assets (bonds generating ordinary income, REITs) in tax-advantaged accounts if possible</li>
                        <li>• <strong>Calculate your tax-equivalent yield</strong> to compare munis vs taxable bonds: Muni yield ÷ (1 - your tax rate)</li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <h3 className="font-semibold text-gray-900 mb-2">For Tax-Advantaged Accounts (IRA, 401k):</h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Both ETFs and mutual funds work equally well - no tax efficiency difference</li>
                        <li>• <strong>Skip municipal bonds</strong> - Use regular taxable bonds for higher yields since you're already tax-deferred</li>
                        <li>• No capital gains taxes on rebalancing within the account</li>
                        <li>• Automatic investing available with mutual funds makes dollar-cost averaging easy</li>
                        <li>• Perfect place for high-dividend stocks, REITs, and actively managed funds</li>
                      </ul>
                    </div>
                  </>
                )}
                
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <h3 className="font-semibold text-gray-900 mb-2">General Best Practices:</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• <strong>Asset location matters</strong> - Put tax-inefficient investments in tax-advantaged accounts</li>
                    <li>• Rebalance annually or when allocation drifts more than 5% from targets</li>
                    <li>• Vanguard's ultra-low expense ratios compound powerfully over decades</li>
                    <li>• Keep 3-6 months of expenses in money market funds for emergencies</li>
                    <li>• Dollar-cost average by investing consistently every month</li>
                    <li>• Consider Roth conversions in low-income years for tax-free growth</li>
                  </ul>
                </div>

                {formData.taxableAccount && (
                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                    <h3 className="font-semibold text-gray-900 mb-2">Understanding Tax-Equivalent Yield:</h3>
                    <p className="text-sm text-gray-700 mb-2">
                      To compare municipal bond yields to taxable bonds, calculate the tax-equivalent yield:
                    </p>
                    <div className="bg-white p-3 rounded border border-purple-200 text-sm font-mono">
                      Tax-Equivalent Yield = Muni Yield ÷ (1 - Your Tax Rate)
                    </div>
                    <p className="text-sm text-gray-700 mt-2">
                      <strong>Example:</strong> If you're in the 32% federal tax bracket and a muni bond yields 3%, 
                      its tax-equivalent yield is 3% ÷ (1 - 0.32) = <strong>4.41%</strong>. This means you'd need 
                      a taxable bond yielding 4.41% to match the muni's after-tax return.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="mb-6 text-blue-100">
                These recommendations are based on your profile. Visit Vanguard.com to open an account and start investing.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://investor.vanguard.com/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white text-blue-600 py-3 rounded-lg font-semibold text-center hover:bg-blue-50 transition-colors"
                >
                  Visit Vanguard.com
                </a>
                <button
                  onClick={resetForm}
                  className="flex-1 bg-blue-800 text-white py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
                >
                  Start Over
                </button>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-gray-50 rounded-xl p-6 text-sm text-gray-600 text-center">
              <p className="font-semibold mb-2">Important Disclaimer</p>
              <p>
                This tool provides educational information only and is not personalized investment advice. 
                Past performance does not guarantee future results. All investments involve risk. 
                Please consult with a qualified financial advisor before making investment decisions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VanguardRoboAdvisor;