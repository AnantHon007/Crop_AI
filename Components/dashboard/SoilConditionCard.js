import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  TestTube, 
  Droplets, 
  Thermometer, 
  Plus,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export default function SoilConditionCard({ soilData }) {
  const getSoilHealthStatus = (ph, nitrogen, phosphorus, potassium) => {
    if (!ph || !nitrogen || !phosphorus || !potassium) return "unknown";
    
    const phOk = ph >= 6.0 && ph <= 7.5;
    const nOk = nitrogen >= 40;
    const pOk = phosphorus >= 20;
    const kOk = potassium >= 150;
    
    const score = [phOk, nOk, pOk, kOk].filter(Boolean).length;
    
    if (score >= 3) return "good";
    if (score >= 2) return "moderate";
    return "poor";
  };

  const getHealthBadge = (status) => {
    switch (status) {
      case "good":
        return <Badge className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="w-3 h-3 mr-1" />
          Good
        </Badge>;
      case "moderate":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <AlertCircle className="w-3 h-3 mr-1" />
          Moderate
        </Badge>;
      case "poor":
        return <Badge className="bg-red-100 text-red-800 border-red-200">
          <AlertCircle className="w-3 h-3 mr-1" />
          Needs Attention
        </Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  if (!soilData) {
    return (
      <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
            <TestTube className="w-5 h-5" />
            Soil Conditions
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <TestTube className="w-12 h-12 text-green-300 mx-auto mb-4" />
          <p className="text-green-600 font-medium mb-2">No soil data available</p>
          <p className="text-green-500 text-sm mb-4">
            Add your soil test results to get personalized recommendations
          </p>
          <Link to={createPageUrl("Profile")}>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Soil Data
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const healthStatus = getSoilHealthStatus(
    soilData.ph_level, 
    soilData.nitrogen, 
    soilData.phosphorus, 
    soilData.potassium
  );

  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-green-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TestTube className="w-5 h-5" />
            Soil Conditions
          </div>
          {getHealthBadge(healthStatus)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Main Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-800">{soilData.ph_level}</div>
              <div className="text-sm text-green-600">pH Level</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Droplets className="w-5 h-5 mx-auto mb-1 text-blue-600" />
              <div className="text-lg font-bold text-blue-800">{soilData.moisture}%</div>
              <div className="text-sm text-blue-600">Moisture</div>
            </div>
          </div>

          {/* Nutrients */}
          <div className="space-y-2">
            <div className="text-sm font-medium text-green-700">Nutrient Levels</div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Nitrogen (N)</span>
                <span className="font-medium text-green-800">{soilData.nitrogen} mg/kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Phosphorus (P)</span>
                <span className="font-medium text-green-800">{soilData.phosphorus} mg/kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Potassium (K)</span>
                <span className="font-medium text-green-800">{soilData.potassium} mg/kg</span>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="flex justify-between items-center pt-4 border-t border-green-100">
            <div className="flex items-center gap-2 text-sm text-green-600">
              <Thermometer className="w-4 h-4" />
              {soilData.temperature}°C
            </div>
            <div className="text-xs text-green-500">
              Last tested: {new Date(soilData.test_date).toLocaleDateString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}