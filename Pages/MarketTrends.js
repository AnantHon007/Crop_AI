import React, { useState, useEffect } from 'react';
import { MarketData } from '@/entities/all';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, IndianRupee } from 'lucide-react';

import MarketPriceTable from '../components/market/MarketPriceTable';
import PriceForecastChart from '../components/market/PriceForecastChart';

export default function MarketTrendsPage() {
  const [marketData, setMarketData] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMarketData();
  }, []);

  const loadMarketData = async () => {
    setLoading(true);
    try {
      const data = await MarketData.list();
      setMarketData(data);
      if (data.length > 0) {
        setSelectedCrop(data[0]);
      }
    } catch (error) {
      console.error("Failed to load market data:", error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid lg:grid-cols-2 gap-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }
  
  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-emerald-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-green-800 flex items-center gap-2">
          <TrendingUp className="w-8 h-8" />
          Market Trends & Prices
        </h1>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2">
            <MarketPriceTable 
              data={marketData}
              onSelectCrop={setSelectedCrop}
              selectedCropId={selectedCrop?.id}
            />
          </div>
          <div className="lg:col-span-3">
            {selectedCrop ? (
              <PriceForecastChart crop={selectedCrop} />
            ) : (
              <Card className="h-full flex items-center justify-center shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
                <div className="text-center">
                  <IndianRupee className="w-12 h-12 text-green-300 mx-auto mb-4" />
                  <p className="text-green-600">Select a crop to view its price forecast.</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}