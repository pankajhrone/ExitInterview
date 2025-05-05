import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import DataPage from './pages/DataPage';
import BarChartPage from './pages/BarChartPage';
import PieChartPage from './pages/PieChartPage';
import CompanyRecommendationPage from './pages/CompanyRecommendationPage';
import SentimentAnalysisPage from './pages/SentimentAnalysisPage';
import ExitReasonsPage from './pages/ExitReasonsPage';
import ManagerFeedbackPage from './pages/ManagerFeedbackPage';
import Settings from './pages/Settings';
import LoginPage from './pages/LoginPage';
import PrivateRoute from './components/auth/PrivateRoute';
import ErrorBoundary from './components/ui/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/data" element={
          <PrivateRoute>
            <Layout>
              <DataPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/charts/bar" element={
          <PrivateRoute>
            <Layout>
              <BarChartPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/charts/pie" element={
          <PrivateRoute>
            <Layout>
              <PieChartPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/company-recommendation" element={
          <PrivateRoute>
            <Layout>
              <CompanyRecommendationPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/sentiment-analysis" element={
          <PrivateRoute>
            <Layout>
              <SentimentAnalysisPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/exit-reasons" element={
          <PrivateRoute>
            <Layout>
              <ExitReasonsPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/manager-feedback" element={
          <PrivateRoute>
            <Layout>
              <ManagerFeedbackPage />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/settings" element={
          <PrivateRoute>
            <Layout>
              <Settings />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;