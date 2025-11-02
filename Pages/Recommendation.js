
import React, { useState, useEffect } from "react";
import { 
  User, // Replaced Farmer with User
  SoilData, 
  CropRecommendation 
} from "@/entities/all";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Lightbulb, 
  RefreshCw, 
  MapPin,
  AlertCircle,
  CheckCircle,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import CropRecommendationCard from "../components/dashboard/CropRecommendationCard";
import SoilInputForm from "../components/recommendations/SoilInputForm";

export default function Recommendations() {
  const [user, setUser] = useState(null); // Changed farmer to user
  const [soilData, setSoilData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [inputParams, setInputParams] = useState({
    location: "",
    season: "kharif",
    budget: "medium"
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await User.me(); // Fetch current user
      setUser(currentUser);
      
      const soilDataList = await SoilData.filter({ created_by: currentUser.email }, "-test_date", 1); // Filter by created_by and get latest
      if (soilDataList.length > 0) {
        setSoilData(soilDataList[0]);
      }
      
      const existingRecommendations = await CropRecommendation.filter(
        { created_by: currentUser.email }, // Filter by created_by
        '-recommended_date'
      );
      setRecommendations(existingRecommendations);
    } catch (error) {
      console.error("Error loading data:", error);
      setError("Failed to load data");
    }
    setLoading(false);
  };

  const generateRecommendations = async () => {
    if (!user || !soilData) {
      setError("Please add your soil data first");
      return;
    }

    setGenerating(true);
    setError(null);

    try {
      const prompt = `
        As an expert agricultural advisor, provide crop recommendations for an Indian farmer based on the following data:
        
        Farmer Profile:
        - Location: ${user.location?.state}, ${user.location?.district}
        - Farm Size: ${user.farm_size} acres
        - Experience: ${user.farming_experience} years
        
        Soil Analysis:
        - pH Level: ${soilData.ph_level}
        - Nitrogen: ${soilData.nitrogen} mg/kg
        - Phosphorus: ${soilData.phosphorus} mg/kg
        - Potassium: ${soilData.potassium} mg/kg
        - Organic Matter: ${soilData.organic_matter}%
        - Moisture: ${soilData.moisture}%
        - Temperature: ${soilData.temperature}°C
        
        Additional Parameters:
        - Season: ${inputParams.season}
        - Budget: ${inputParams.budget}
        - Preferred Location: ${inputParams.location}
        
        Please provide 5 crop recommendations with detailed analysis including suitability scores, expected yields, and market potential. Consider local climate, soil conditions, and current market trends.
      `;

      const response = await InvokeLLM({
        prompt,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            recommendations: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  crop_name: { type: "string" },
                  suitability_score: { type: "number" },
                  expected_yield: { type: "number" },
                  estimated_profit: { type: "number" },
                  growing_season: { type: "string" },
                  water_requirement: { 
                    type: "string", 
                    enum: ["low", "medium", "high"] 
                  },
                  market_demand: { 
                    type: "string", 
                    enum: ["low", "medium", "high"] 
                  },
                  ai_reasoning: { type: "string" }
                }
              }
            }
          }
        }
      });

      if (response.recommendations) {
        const savedRecommendations = [];
        
        for (const rec of response.recommendations) {
          // created_by will be automatically added by the SDK
          const savedRec = await CropRecommendation.create({
            ...rec,
            recommended_date: new Date().toISOString().split('T')[0]
          });
          savedRecommendations.push(savedRec);
        }
        
        setRecommendations(prev => [...savedRecommendations, ...prev]);
      }
    } catch (error) {
      console.error("Error generating recommendations:", error);
      setError("Failed to generate recommendations. Please try again.");
    }
    
    setGenerating(false);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid md:grid-cols-2 gap-6">
          {[1,2].map(i => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-emerald-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-green-800 flex items-center gap-2">
              <Lightbulb className="w-8 h-8" />
              Crop Recommendations
            </h1>
            <p className="text-green-600 mt-1">AI-powered suggestions based on your soil and local conditions</p>
          </div>
          <Button 
            onClick={generateRecommendations}
            disabled={generating || !soilData}
            className="bg-green-600 hover:bg-green-700 shadow-lg"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Get New Recommendations
              </>
            )}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Input Parameters */}
        <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-green-800">Recommendation Parameters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Specific Location</Label>
                <Input
                  id="location"
                  placeholder="e.g. Near river, hill area"
                  value={inputParams.location}
                  onChange={(e) => setInputParams(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="season">Growing Season</Label>
                <Select
                  value={inputParams.season}
                  onValueChange={(value) => setInputParams(prev => ({ ...prev, season: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kharif">Kharif (Jun-Oct)</SelectItem>
                    <SelectItem value="rabi">Rabi (Nov-Apr)</SelectItem>
                    <SelectItem value="zaid">Zaid (Apr-Jun)</SelectItem>
                    <SelectItem value="year-round">Year-round</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Investment Budget</Label>
                <Select
                  value={inputParams.budget}
                  onValueChange={(value) => setInputParams(prev => ({ ...prev, budget: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (₹10,000-50,000)</SelectItem>
                    <SelectItem value="medium">Medium (₹50,000-2,00,000)</SelectItem>
                    <SelectItem value="high">High (₹2,00,000+)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Soil Data Check */}
        {!soilData && (
          <Card className="shadow-lg bg-yellow-50 border-yellow-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
                <div>
                  <h3 className="font-semibold text-yellow-800">Soil Data Required</h3>
                  <p className="text-yellow-700 text-sm">Add your soil test data to get accurate crop recommendations.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Soil Input Form */}
        {!soilData && user && (
          <SoilInputForm onSave={(data) => setSoilData(data)} />
        )}

        {/* Recommendations Grid */}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-green-800 mb-6 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Your Personalized Recommendations
            </h2>
            <AnimatePresence>
              <div className="grid gap-6">
                {recommendations.map((recommendation, index) => (
                  <motion.div
                    key={recommendation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CropRecommendationCard recommendation={recommendation} />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          </div>
        )}

        {recommendations.length === 0 && !loading && (
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
            <CardContent className="text-center py-12">
              <Lightbulb className="w-16 h-16 text-green-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-green-800 mb-2">Ready to Get Started?</h3>
              <p className="text-green-600 mb-6">
                Get AI-powered crop recommendations tailored to your soil and location
              </p>
              <Button 
                onClick={generateRecommendations}
                disabled={!soilData}
                className="bg-green-600 hover:bg-green-700"
              >
                Generate My First Recommendations
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
