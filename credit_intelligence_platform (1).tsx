import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell, RadialBarChart, RadialBar } from 'recharts';
import { AlertTriangle, TrendingUp, TrendingDown, Activity, Shield, DollarSign, Globe, Calendar, Filter, Search, RefreshCw, Bell, ExternalLink } from 'lucide-react';

const CreditIntelligencePlatform = () => {
  const [selectedEntity, setSelectedEntity] = useState('AAPL');
  const [timeRange, setTimeRange] = useState('1M');
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  
  // Simulated real-time data
  const [entities] = useState([
    { id: 'AAPL', name: 'Apple Inc.', sector: 'Technology', score: 892, change: 5, risk: 'Low' },
    { id: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', score: 734, change: -12, risk: 'Medium' },
    { id: 'JPM', name: 'JPMorgan Chase', sector: 'Financial', score: 845, change: 8, risk: 'Low' },
    { id: 'BAC', name: 'Bank of America', sector: 'Financial', score: 789, change: -3, risk: 'Medium' },
    { id: 'AMZN', name: 'Amazon.com Inc.', sector: 'Technology', score: 856, change: 15, risk: 'Low' }
  ]);

  const [historicalData] = useState([
    { date: '2024-01', AAPL: 875, TSLA: 756, JPM: 834, BAC: 798, AMZN: 831 },
    { date: '2024-02', AAPL: 882, TSLA: 742, JPM: 841, BAC: 785, AMZN: 845 },
    { date: '2024-03', AAPL: 888, TSLA: 738, JPM: 839, BAC: 791, AMZN: 848 },
    { date: '2024-04', AAPL: 885, TSLA: 745, JPM: 842, BAC: 787, AMZN: 852 },
    { date: '2024-05', AAPL: 891, TSLA: 729, JPM: 845, BAC: 789, AMZN: 856 },
    { date: '2024-06', AAPL: 892, TSLA: 734, JPM: 845, BAC: 789, AMZN: 856 }
  ]);

  const [featureImportance] = useState([
    { feature: 'Revenue Growth', importance: 0.23, value: '+12.5%', impact: 'positive' },
    { feature: 'Debt-to-Equity', importance: 0.19, value: '0.31', impact: 'positive' },
    { feature: 'Cash Flow', importance: 0.17, value: '$28.5B', impact: 'positive' },
    { feature: 'Market Sentiment', importance: 0.15, value: '0.78', impact: 'positive' },
    { feature: 'Industry Outlook', importance: 0.12, value: 'Strong', impact: 'positive' },
    { feature: 'Regulatory Risk', importance: 0.08, value: 'Low', impact: 'neutral' },
    { feature: 'ESG Score', importance: 0.06, value: '82/100', impact: 'positive' }
  ]);

  const [recentEvents] = useState([
    {
      timestamp: '2024-08-22 14:30',
      source: 'Financial News',
      event: 'Apple announces record Q3 earnings',
      impact: 'Positive',
      scoreImpact: +5,
      confidence: 0.92
    },
    {
      timestamp: '2024-08-22 11:15',
      source: 'SEC Filing',
      event: 'Increased R&D investment disclosed',
      impact: 'Positive',
      scoreImpact: +2,
      confidence: 0.85
    },
    {
      timestamp: '2024-08-21 16:45',
      source: 'Market Data',
      event: 'Tech sector rally continues',
      impact: 'Positive',
      scoreImpact: +3,
      confidence: 0.78
    }
  ]);

  const [macroFactors] = useState([
    { factor: 'Interest Rates', value: '5.25%', trend: 'stable', impact: 'neutral' },
    { factor: 'GDP Growth', value: '+2.1%', trend: 'up', impact: 'positive' },
    { factor: 'Inflation', value: '3.2%', trend: 'down', impact: 'positive' },
    { factor: 'VIX', value: '18.5', trend: 'down', impact: 'positive' }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Simulate random alerts
      if (Math.random() > 0.95) {
        const newAlert = {
          id: Date.now(),
          entity: entities[Math.floor(Math.random() * entities.length)].name,
          type: Math.random() > 0.5 ? 'score_change' : 'market_event',
          message: Math.random() > 0.5 ? 'Credit score increased by 8 points' : 'Negative market sentiment detected',
          severity: Math.random() > 0.7 ? 'high' : 'medium',
          timestamp: new Date()
        };
        setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [entities]);

  const selectedEntityData = entities.find(e => e.id === selectedEntity);
  
  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Low': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'High': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 800) return 'text-green-600';
    if (score >= 700) return 'text-yellow-600';
    return 'text-red-600';
  };

  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLastUpdate(new Date());
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-semibold text-gray-900">CredTech Intelligence Platform</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={refreshData}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <div className="text-sm text-gray-500">
                Last updated: {lastUpdate.toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Controls */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-gray-400" />
              <select
                value={selectedEntity}
                onChange={(e) => setSelectedEntity(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 bg-white"
              >
                {entities.map(entity => (
                  <option key={entity.id} value={entity.id}>
                    {entity.name} ({entity.id})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 bg-white"
              >
                <option value="1D">1 Day</option>
                <option value="1W">1 Week</option>
                <option value="1M">1 Month</option>
                <option value="3M">3 Months</option>
                <option value="1Y">1 Year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Entity Overview & Score */}
          <div className="space-y-6">
            {/* Entity Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">{selectedEntityData?.name}</h2>
                <span className="text-sm text-gray-500">{selectedEntityData?.sector}</span>
              </div>
              
              <div className="text-center mb-6">
                <div className={`text-4xl font-bold mb-2 ${getScoreColor(selectedEntityData?.score)}`}>
                  {selectedEntityData?.score}
                </div>
                <div className="text-sm text-gray-600 mb-2">Credit Score</div>
                <div className="flex items-center justify-center space-x-2">
                  {selectedEntityData?.change > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <span className={selectedEntityData?.change > 0 ? 'text-green-600' : 'text-red-600'}>
                    {selectedEntityData?.change > 0 ? '+' : ''}{selectedEntityData?.change} pts
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Risk Level</span>
                <span className={`text-sm font-medium ${getRiskColor(selectedEntityData?.risk)}`}>
                  {selectedEntityData?.risk}
                </span>
              </div>
            </div>

            {/* Feature Importance */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Importance</h3>
              <div className="space-y-3">
                {featureImportance.map((feature, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{feature.feature}</span>
                        <span className="text-sm text-gray-600">{(feature.importance * 100).toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            feature.impact === 'positive' ? 'bg-green-500' :
                            feature.impact === 'negative' ? 'bg-red-500' : 'bg-gray-400'
                          }`}
                          style={{ width: `${feature.importance * 100}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Value: {feature.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Bell className="h-4 w-4 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
              </div>
              <div className="space-y-3">
                {alerts.length === 0 ? (
                  <div className="text-sm text-gray-500 text-center py-4">No recent alerts</div>
                ) : (
                  alerts.map(alert => (
                    <div key={alert.id} className="border-l-4 border-yellow-400 pl-3">
                      <div className="text-sm font-medium text-gray-900">{alert.entity}</div>
                      <div className="text-sm text-gray-600">{alert.message}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {alert.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Middle Column - Charts */}
          <div className="space-y-6">
            {/* Historical Trend */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Credit Score Trend</h3>
              <div className="h-64">
                <LineChart width={400} height={250} data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={['dataMin - 10', 'dataMax + 10']} />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey={selectedEntity} 
                    stroke="#2563eb" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </div>
            </div>

            {/* Sector Comparison */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sector Comparison</h3>
              <div className="h-64">
                <BarChart width={400} height={250} data={entities}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="id" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" fill="#3b82f6" />
                </BarChart>
              </div>
            </div>
          </div>

          {/* Right Column - Events & Analysis */}
          <div className="space-y-6">
            {/* Recent Events */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Events Impact</h3>
              <div className="space-y-4">
                {recentEvents.map((event, index) => (
                  <div key={index} className="border-l-4 border-blue-400 pl-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{event.source}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        event.impact === 'Positive' ? 'bg-green-100 text-green-800' :
                        event.impact === 'Negative' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {event.scoreImpact > 0 ? '+' : ''}{event.scoreImpact} pts
                      </span>
                    </div>
                    <div className="text-sm text-gray-700 mb-2">{event.event}</div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{event.timestamp}</span>
                      <span>Confidence: {(event.confidence * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Macro Factors */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="h-4 w-4 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Macro Factors</h3>
              </div>
              <div className="space-y-3">
                {macroFactors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{factor.factor}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-900">{factor.value}</span>
                      {factor.trend === 'up' ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : factor.trend === 'down' ? (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      ) : (
                        <Activity className="h-3 w-3 text-gray-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Model Performance */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Model Performance</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">94.2%</div>
                  <div className="text-xs text-gray-600">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">0.91</div>
                  <div className="text-xs text-gray-600">F1 Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">15ms</div>
                  <div className="text-xs text-gray-600">Latency</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">99.8%</div>
                  <div className="text-xs text-gray-600">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Explanation */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Credit Score Explanation</h3>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">
              The current credit score of <strong>{selectedEntityData?.score}</strong> for {selectedEntityData?.name} is based on a comprehensive analysis of multiple data sources and factors:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Key Positive Factors:</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Strong revenue growth (+12.5% YoY)</li>
                  <li>• Healthy debt-to-equity ratio (0.31)</li>
                  <li>• Robust cash flow generation ($28.5B)</li>
                  <li>• Positive market sentiment (0.78/1.0)</li>
                  <li>• Strong industry outlook</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Monitoring Areas:</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Regulatory environment changes</li>
                  <li>• Competitive pressures</li>
                  <li>• Macroeconomic conditions</li>
                  <li>• Supply chain disruptions</li>
                  <li>• ESG compliance metrics</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-700 mt-4">
              The model continuously processes real-time data from financial statements, news sources, market data, and macroeconomic indicators to provide up-to-date assessments. Recent positive earnings announcements have contributed to the {selectedEntityData?.change > 0 ? 'increase' : 'decrease'} of {Math.abs(selectedEntityData?.change)} points in the credit score.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditIntelligencePlatform;