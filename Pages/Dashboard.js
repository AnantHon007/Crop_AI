
import React, { useState, useEffect } from "react";
import { 
  User, // Replaced Farmer with User
  SoilData, 
  CropRecommendation, 
  MarketData 
} from "@/entities/all";
import { InvokeLLM } from "@/integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Thermometer, 
  Droplets, 
  Sun, 
  Wind, 
  TrendingUp, 
  Sprout, 
  IndianRupee,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Bug,
  MessageCircle
} from "lucide-react";
import { format } from "date-fns";

import WeatherWidget from "../components/dashboard/WeatherWidget";
import SoilConditionCard from "../components/dashboard/SoilConditionCard";
import CropRecommendationCard from "../components/dashboard/CropRecommendationCard";
import QuickStats from "../components/dashboard/QuickStats";

export default function Dashboard() {
  const [user, setUser] = useState(null); // Changed farmer to user
  const [soilData, setSoilData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      // Load soil data for the current user
      const soilDataList = await SoilData.filter({ created_by: currentUser.email }, "-test_date", 1);
      if (soilDataList.length > 0) {
        setSoilData(soilDataList[0]);
      }
      
      // Load recent recommendations for the current user
      const recentRecommendations = await CropRecommendation.filter(
        { created_by: currentUser.email }, 
        '-recommended_date', 
        3
      );
      setRecommendations(recentRecommendations);

      // Simulate weather data (in production, would come from weather API)
      setWeatherData({
        temperature: 28,
        humidity: 65,
        rainfall: 12,
        windSpeed: 8,
        condition: "Partly Cloudy",
        forecast: [
          { day: "Today", temp: 28, condition: "sunny" },
          { day: "Tomorrow", temp: 30, condition: "cloudy" },
          { day: "Day 3", temp: 26, condition: "rainy" }
        ]
      });

    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-green-200 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-32 bg-green-100 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-emerald-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-green-800">
              Welcome back, {user?.full_name || "Farmer"}! 🌾
            </h1>
            <p className="text-green-600 mt-1">
              {format(new Date(), "EEEE, MMMM do, yyyy")} • Let's grow something amazing today
            </p>
          </div>
          <Link to={createPageUrl("Recommendations")}>
            <Button className="bg-green-600 hover:bg-green-700 shadow-lg">
              <Lightbulb className="w-4 h-4 mr-2" />
              Get New Recommendations
            </Button>
          </Link>
        </div>

        {/* Quick Stats */}
        <QuickStats 
          farmSize={user?.farm_size || 0}
          soilHealth={soilData ? "Good" : "Unknown"}
          activeRecommendations={recommendations.length}
        />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weather & Soil Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <WeatherWidget weatherData={weatherData} />
              <SoilConditionCard soilData={soilData} />
            </div>

            {/* Recent Recommendations */}
            <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-bold text-green-800 flex items-center gap-2">
                  <Sprout className="w-5 h-5" />
                  Recent Crop Recommendations
                </CardTitle>
                <Link to={createPageUrl("Recommendations")}>
                  <Button variant="outline" size="sm" className="border-green-300 text-green-700 hover:bg-green-50">
                    View All <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {recommendations.length > 0 ? (
                  <div className="space-y-4">
                    {recommendations.map((rec) => (
                      <CropRecommendationCard key={rec.id} recommendation={rec} compact />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Sprout className="w-12 h-12 text-green-300 mx-auto mb-4" />
                    <p className="text-green-600 font-medium">No recommendations yet</p>
                    <p className="text-green-500 text-sm mt-1">
                      Add your soil data to get personalized crop recommendations
                    </p>
                    <Link to={createPageUrl("Recommendations")}>
                      <Button className="mt-4 bg-green-600 hover:bg-green-700">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Actions & Market Info */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to={createPageUrl("DiseaseDetection")}>
                  <Button variant="secondary" className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0">
                    <Bug className="w-4 h-4 mr-2" />
                    Check Crop Disease
                  </Button>
                </Link>
                <Link to={createPageUrl("MarketTrends")}>
                  <Button variant="secondary" className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Market Prices
                  </Button>
                </Link>
                <Link to={createPageUrl("AIAssistant")}>
                  <Button variant="secondary" className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Ask AI Assistant
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Farming Tips */}
            <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Today's Farming Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                  <p className="text-green-800 text-sm">Monitor soil moisture levels regularly for optimal crop growth</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5" />
                  <p className="text-blue-800 text-sm">Watch for early signs of pest infestation in your crops</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                  <Sun className="w-4 h-4 text-orange-600 mt-0.5" />
                  <p className="text-orange-800 text-sm">Best time for irrigation is early morning or evening</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
