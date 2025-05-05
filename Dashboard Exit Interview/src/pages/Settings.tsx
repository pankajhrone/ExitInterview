import React from 'react';
import { Database, Key, AlertTriangle } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-1">Dashboard Settings</h1>
        <p className="text-neutral-500 dark:text-neutral-400">
          Manage your Airtable connection and dashboard preferences
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* API Settings */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
            <div className="flex items-start">
              <div className="mr-4 p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-500 dark:text-primary-300">
                <Key size={24} />
              </div>
              <div>
                <h2 className="text-lg font-medium text-neutral-900 dark:text-white">API Connection</h2>
                <p className="text-neutral-500 dark:text-neutral-400 mt-1 mb-4">
                  Your Airtable API connection details
                </p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                      API Key
                    </label>
                    <div className="relative">
                      <input 
                        type="password" 
                        value="pat7h55sJVSLztfji.cde7927f0b96****************************************"
                        disabled
                        className="w-full px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-neutral-200 dark:bg-neutral-600 rounded">
                        Update
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                      Base ID
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value="appJjziaVjUzQQiMi"
                        disabled
                        className="w-full px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-neutral-200 dark:bg-neutral-600 rounded">
                        Update
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                      Table Name
                    </label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value="ExitInterviewCopy"
                        disabled
                        className="w-full px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-neutral-200 dark:bg-neutral-600 rounded">
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Data Refresh Settings */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
            <div className="flex items-start">
              <div className="mr-4 p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-500 dark:text-primary-300">
                <Database size={24} />
              </div>
              <div>
                <h2 className="text-lg font-medium text-neutral-900 dark:text-white">Data Refresh Settings</h2>
                <p className="text-neutral-500 dark:text-neutral-400 mt-1 mb-4">
                  Control how often your dashboard data is refreshed
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="auto-refresh" className="rounded" checked />
                    <label htmlFor="auto-refresh" className="text-neutral-700 dark:text-neutral-300">
                      Enable automatic refresh
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                      Refresh interval
                    </label>
                    <select className="w-full px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200">
                      <option value="300000">Every 5 minutes</option>
                      <option value="600000">Every 10 minutes</option>
                      <option value="1800000">Every 30 minutes</option>
                      <option value="3600000">Every 1 hour</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Alerts/Tips */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
            <div className="flex items-start">
              <div className="mr-4 p-3 rounded-lg bg-warning-500/10 text-warning-500">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h2 className="text-lg font-medium text-neutral-900 dark:text-white">Data Security</h2>
                <p className="text-neutral-500 dark:text-neutral-400 mt-1">
                  Your API key grants full access to your Airtable base. For production use, we recommend:
                </p>
                <ul className="list-disc list-inside mt-2 text-neutral-600 dark:text-neutral-400 text-sm space-y-1">
                  <li>Create a restricted API key with read-only access</li>
                  <li>Set up proper CORS restrictions</li>
                  <li>Use a serverless function to proxy API requests</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-card p-6">
            <h2 className="text-lg font-medium text-neutral-900 dark:text-white mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded transition-colors">
                Refresh All Data
              </button>
              <button className="w-full px-4 py-2 bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-700 dark:hover:bg-neutral-600 text-neutral-800 dark:text-neutral-200 rounded transition-colors">
                Reset Dashboard
              </button>
              <button className="w-full px-4 py-2 bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-700 dark:hover:bg-neutral-600 text-neutral-800 dark:text-neutral-200 rounded transition-colors">
                Export Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;