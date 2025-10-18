"use client";
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, BarChart3, Calendar, ExternalLink, Building2 } from 'lucide-react';

const CompanyDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [newsData, setNewsData] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState('AAPL');
  const [loading, setLoading] = useState(true);

  // Mock API endpoints (replace with your actual FastAPI routes)
  const API_BASE = 'http://localhost:8000'; // Your FastAPI base URL

  // Mock data for demonstration
  const mockDashboardData = {
    company: {
      name: 'Apple Inc.',
      symbol: 'AAPL',
      price: 175.43,
      change: 2.34,
      changePercent: 1.35
    },
    metrics: {
      marketCap: '2.85T',
      revenue: '394.3B',
      employees: '164K',
      peRatio: '28.5'
    },
    chartData: [
      { month: 'Jan', value: 165 },
      { month: 'Feb', value: 170 },
      { month: 'Mar', value: 168 },
      { month: 'Apr', value: 175 },
      { month: 'May', value: 172 },
      { month: 'Jun', value: 175.43 }
    ],
    recentEvents: [
      { date: '2024-01-15', event: 'Q4 Earnings Release', impact: 'positive' },
      { date: '2024-01-10', event: 'New Product Launch', impact: 'positive' },
      { date: '2024-01-05', event: 'Supply Chain Update', impact: 'neutral' }
    ]
  };

  const mockNewsData = [
    {
      id: 1,
      title: 'Apple Reports Strong Q4 Earnings, Beats Expectations',
      summary: 'Apple Inc. reported quarterly earnings that exceeded analyst expectations, driven by strong iPhone sales and services revenue.',
      publishedAt: '2024-01-15T10:30:00Z',
      source: 'Reuters',
      url: '#',
      sentiment: 'positive'
    },
    {
      id: 2,
      title: 'New iPhone Model Expected to Drive Growth',
      summary: 'Analysts predict the upcoming iPhone release will boost Apple\'s market position in the premium smartphone segment.',
      publishedAt: '2024-01-14T14:22:00Z',
      source: 'Bloomberg',
      url: '#',
      sentiment: 'positive'
    },
    {
      id: 3,
      title: 'Supply Chain Challenges Continue to Impact Tech Sector',
      summary: 'Apple and other tech giants face ongoing supply chain disruptions that could affect production schedules.',
      publishedAt: '2024-01-13T09:15:00Z',
      source: 'Wall Street Journal',
      url: '#',
      sentiment: 'neutral'
    },
    {
      id: 4,
      title: 'Apple Services Revenue Reaches New Milestone',
      summary: 'The company\'s services division continues to show strong growth, contributing significantly to overall revenue.',
      publishedAt: '2024-01-12T16:45:00Z',
      source: 'CNBC',
      url: '#',
      sentiment: 'positive'
    },
    {
      id: 5,
      title: 'Regulatory Concerns in European Markets',
      summary: 'EU regulators are examining Apple\'s app store policies, which could impact future revenue streams.',
      publishedAt: '2024-01-11T11:30:00Z',
      source: 'Financial Times',
      url: '#',
      sentiment: 'negative'
    }
  ];

  // Simulate API calls (replace with actual FastAPI calls)
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      try {
        // In a real app, you would make actual API calls like:
        // const dashboardResponse = await fetch(`{API_BASE}/dashboard/{selectedCompany}`);
        // const dashboardData = await dashboardResponse.json();
        // const newsResponse = await fetch(`{API_BASE}/news/{selectedCompany}`);
        // const newsData = await newsResponse.json();
        
        // For demo purposes, we'll use mock data with a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setDashboardData(mockDashboardData);
        setNewsData(mockNewsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCompany]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'negative': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* News Sidebar */}
        <div className="w-1/3 bg-white shadow-lg border-r border-gray-200 h-screen overflow-y-auto">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <h2 className="text-2xl font-bold mb-2">Company News</h2>
            <p className="text-blue-100">Latest updates for {dashboardData?.company?.name}</p>
          </div>
          
          <div className="p-4 space-y-4">
            {newsData.map((article) => (
              <div key={article.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-xs px-2 py-1 rounded-full {getSentimentColor(article.sentiment)}`}>
                    {article.sentiment}
                  </span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {article.summary}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="font-medium">{article.source}</span>
                  <span>{formatDate(article.publishedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Dashboard */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {dashboardData?.company?.name}
                </h1>
                <div className="flex items-center space-x-4">
                  <span className="text-lg font-mono text-black">
                    {dashboardData?.company?.symbol}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">{dashboardData?.company?.price}</span>
                    <span className={`flex items-center text-sm font-semibold {
                      dashboardData?.company?.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {dashboardData?.company?.change >= 0 ? (
                        <TrendingUp className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 mr-1" />
                      )}
                      {dashboardData?.company?.changePercent}%
                    </span>
                  </div>
                </div>
              </div>
              
              <select 
                value={selectedCompany} 
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
              >
                <option value="AAPL">Apple Inc.</option>
                <option value="MSFT">Microsoft</option>
                <option value="GOOGL">Alphabet</option>
                <option value="AMZN">Amazon</option>
              </select>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Market Cap</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardData?.metrics?.marketCap}</p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardData?.metrics?.revenue}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Employees</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardData?.metrics?.employees}</p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">P/E Ratio</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardData?.metrics?.peRatio}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Charts and Recent Events */}
          <div className="grid grid-cols-2 gap-8">
            {/* Price Chart */}
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">6-Month Price Trend</h3>
              <div className="h-64 flex items-end space-x-4">
                {dashboardData?.chartData?.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-blue-500 rounded-t transition-all duration-500 hover:bg-blue-600"
                      style={{ 
                        height: `{(data.value / Math.max(...dashboardData.chartData.map(d => d.value))) * 200}px`,
                        minHeight: '20px'
                      }}
                    ></div>
                    <div className="mt-2 text-xs text-gray-600 text-center">
                      <div>{data.month}</div>
                      <div className="font-semibold">{data.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Events */}
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Events</h3>
              <div className="space-y-4">
                {dashboardData?.recentEvents?.map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900">{event.event}</p>
                        <p className="text-sm text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full {getImpactColor(event.impact)}`}>
                      {event.impact}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;