import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MapPin, 
  TestTube, 
  Lightbulb,
  TrendingUp
} from "lucide-react";

export default function QuickStats({ farmSize, soilHealth, activeRecommendations }) {
  const stats = [
    {
      icon: MapPin,
      label: "Farm Size",
      value: `${farmSize || 0} acres`,
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      icon: TestTube,
      label: "Soil Health",
      value: soilHealth,
      color: soilHealth === "Good" ? "text-emerald-600" : soilHealth === "Unknown" ? "text-gray-600" : "text-yellow-600",
      bg: soilHealth === "Good" ? "bg-emerald-50" : soilHealth === "Unknown" ? "bg-gray-50" : "bg-yellow-50"
    },
    {
      icon: Lightbulb,
      label: "Active Recommendations",
      value: activeRecommendations,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: TrendingUp,
      label: "Growth Status",
      value: "Excellent",
      color: "text-purple-600",
      bg: "bg-purple-50"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <div className="text-lg font-bold text-green-800">{stat.value}</div>
                <div className="text-sm text-green-600">{stat.label}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}