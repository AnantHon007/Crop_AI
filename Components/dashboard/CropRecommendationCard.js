import React from "react";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Droplets, 
  IndianRupee,
  Star
} from "lucide-react";

export default function CropRecommendationCard({ recommendation, compact = false }) {
  const getWaterRequirementColor = (level) => {
    switch (level) {
      case "low": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "medium": return "bg-blue-100 text-blue-800 border-blue-200";
      case "high": return "bg-indigo-100 text-indigo-800 border-indigo-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getDemandColor = (level) => {
    switch (level) {
      case "low": return "bg-red-100 text-red-800 border-red-200";
      case "medium": return "bg-orange-100 text-orange-800 border-orange-200";
      case "high": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (compact) {
    return (
      <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {recommendation.crop_name?.[0]?.toUpperCase()}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-green-800">{recommendation.crop_name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">
                <Star className="w-3 h-3 mr-1" />
                {recommendation.suitability_score}/100
              </Badge>
              <Badge className={getDemandColor(recommendation.market_demand)} variant="outline">
                {recommendation.market_demand} demand
              </Badge>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-green-800 flex items-center">
            <IndianRupee className="w-4 h-4" />
            {recommendation.estimated_profit?.toLocaleString() || 0}
          </div>
          <div className="text-sm text-green-600">Expected Profit</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-green-200 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-green-800 mb-2">{recommendation.crop_name}</h3>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-100 text-green-800 border-green-200">
                <Star className="w-3 h-3 mr-1" />
                {recommendation.suitability_score}/100 Match
              </Badge>
              <Badge className={getDemandColor(recommendation.market_demand)}>
                <TrendingUp className="w-3 h-3 mr-1" />
                {recommendation.market_demand} Demand
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-800 flex items-center">
              <IndianRupee className="w-5 h-5" />
              {recommendation.estimated_profit?.toLocaleString() || 0}
            </div>
            <div className="text-sm text-green-600">Est. Profit/Acre</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-lg font-bold text-blue-800">{recommendation.expected_yield} kg</div>
            <div className="text-sm text-blue-600">Expected Yield</div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="text-lg font-bold text-purple-800">{recommendation.growing_season}</div>
            <div className="text-sm text-purple-600">Season</div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Badge className={getWaterRequirementColor(recommendation.water_requirement)}>
            <Droplets className="w-3 h-3 mr-1" />
            {recommendation.water_requirement} Water Need
          </Badge>
        </div>

        {recommendation.ai_reasoning && (
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-800 mb-2">AI Recommendation</h4>
            <p className="text-green-700 text-sm">{recommendation.ai_reasoning}</p>
          </div>
        )}
      </div>
    </div>
  );
}