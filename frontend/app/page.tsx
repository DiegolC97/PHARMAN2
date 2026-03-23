'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

interface ApiResponse {
  message: string;
  version: string;
  docs: string;
}

export default function Home() {
  const [apiStatus, setApiStatus] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkApi = async () => {
      try {
        const response = await axios.get<ApiResponse>(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/`
        );
        setApiStatus(response.data);
      } catch (error) {
        console.error('API connection error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkApi();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              PHARMAN1
            </h1>
            <p className="text-xl text-gray-600">
              Pharmaceutical Management System
            </p>
          </div>

          {/* Status Card */}
          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              System Status
            </h2>

            <div className="space-y-4">
              {/* Frontend Status */}
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="font-medium text-gray-700">Frontend</span>
                </div>
                <span className="text-green-600 font-semibold">Running</span>
              </div>

              {/* Backend Status */}
              <div
                className={`flex items-center justify-between p-4 rounded-lg ${
                  loading
                    ? 'bg-yellow-50'
                    : apiStatus
                    ? 'bg-green-50'
                    : 'bg-red-50'
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-3 h-3 rounded-full mr-3 ${
                      loading
                        ? 'bg-yellow-500'
                        : apiStatus
                        ? 'bg-green-500'
                        : 'bg-red-500'
                    }`}
                  ></div>
                  <span className="font-medium text-gray-700">Backend API</span>
                </div>
                <span
                  className={`font-semibold ${
                    loading
                      ? 'text-yellow-600'
                      : apiStatus
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {loading
                    ? 'Checking...'
                    : apiStatus
                    ? 'Connected'
                    : 'Disconnected'}
                </span>
              </div>

              {/* Database Status */}
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <span className="font-medium text-gray-700">PostgreSQL</span>
                </div>
                <span className="text-blue-600 font-semibold">Ready</span>
              </div>
            </div>

            {apiStatus && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>API Version:</strong> {apiStatus.version}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  <strong>Message:</strong> {apiStatus.message}
                </p>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="http://localhost:8000/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                API Documentation
              </h3>
              <p className="text-gray-600 text-sm">
                Explore the FastAPI interactive docs
              </p>
            </a>

            <a
              href="http://localhost:8000/redoc"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                API ReDoc
              </h3>
              <p className="text-gray-600 text-sm">
                Alternative API documentation
              </p>
            </a>

            <div className="block p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Tech Stack
              </h3>
              <ul className="text-gray-600 text-sm space-y-1">
                <li>• Next.js 14</li>
                <li>• FastAPI</li>
                <li>• PostgreSQL</li>
                <li>• Docker</li>
              </ul>
            </div>
          </div>

          {/* Getting Started */}
          <div className="mt-8 bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Getting Started
            </h2>
            <div className="prose max-w-none">
              <p className="text-gray-600 mb-4">
                Welcome to PHARMAN1! This is a full-stack pharmaceutical
                management system built with modern technologies.
              </p>
              <div className="bg-gray-50 rounded p-4 font-mono text-sm">
                <p className="text-gray-700">
                  # Start the development environment
                </p>
                <p className="text-gray-700">docker-compose up --build</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
