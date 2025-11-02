import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle,
  AlertTriangle, 
  AlertCircle,
  Stethoscope,
  Shield,
  RefreshCw
} from "lucide-react";

export default function DiseaseResult({ result, onNewAnalysis, originalImage }) {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case "mild":
        return "bg-green-100 text-green-800 border-green-200";
      case "moderate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "severe":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "mild":
        return <CheckCircle className="w-4 h-4" />;
      case "moderate":
        return <AlertTriangle className="w-4 h-4" />;
      case "severe":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const isHealthy = result.is_healthy || result.detected_disease?.toLowerCase().includes("no disease");

  return (
    <div className="space-y-6">
      {/* Result Header */}
      <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <img
                src={originalImage}
                alt="Analyzed crop"
                className="w-full rounded-lg shadow-md"
              />
            </div>
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-green-800 mb-2">Analysis Complete</h2>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium">Crop Type:</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-800">
                      {result.crop_type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium">Confidence:</span>
                    <Badge className="bg-green-100 text-green-800">
                      {result.confidence_score}% Accurate
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Disease Status */}
              <div className="p-4 rounded-lg border">
                {isHealthy ? (
                  <div className="text-center">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-green-800 mb-1">Healthy Crop</h3>
                    <p className="text-green-600">No diseases detected in your crop</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <AlertTriangle className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-orange-800 mb-1">Disease Detected</h3>
                    <p className="text-orange-600 mb-3">{result.detected_disease}</p>
                    <Badge className={getSeverityColor(result.severity)}>
                      {getSeverityIcon(result.severity)}
                      <span className="ml-1 capitalize">{result.severity} Severity</span>
                    </Badge>
                  </div>
                )}
              </div>

              <Button 
                onClick={onNewAnalysis}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Analyze Another Image
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Treatment Recommendations */}
      {!isHealthy && result.treatment_suggestions && result.treatment_suggestions.length > 0 && (
        <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
              <Stethoscope className="w-5 h-5" />
              Treatment Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {result.treatment_suggestions.map((treatment, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                  <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-orange-800 text-sm font-bold">{index + 1}</span>
                  </div>
                  <p className="text-orange-800">{treatment}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Prevention Tips */}
      {result.prevention_tips && result.prevention_tips.length > 0 && (
        <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Prevention Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {result.prevention_tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-3 h-3 text-green-800" />
                  </div>
                  <p className="text-green-800">{tip}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}