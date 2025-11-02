
import React, { useState } from "react";
import { 
  DiseaseDetection as DiseaseDetectionEntity,
  User // Import User
} from "@/entities/all";
import { UploadFile, ExtractDataFromUploadedFile, InvokeLLM } from "@/integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Upload, 
  Camera, 
  Bug,
  AlertTriangle,
  CheckCircle,
  Loader2,
  Image as ImageIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import ImageUploadZone from "../components/disease/ImageUploadZone";
import DiseaseResult from "../components/disease/DiseaseResult";

export default function DiseaseDetection() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    setError(null);

    try {
      const user = await User.me(); // Get current user
      // Upload the image
      const { file_url } = await UploadFile({ file: selectedImage });

      // Analyze the image using AI
      const prompt = `
        You are an expert plant pathologist. Analyze this crop image and provide:
        1. Crop type identification
        2. Disease detection (if any)
        3. Disease severity level (mild, moderate, severe)
        4. Confidence score (0-100)
        5. Treatment recommendations
        6. Prevention tips
        
        Be very thorough and accurate in your analysis. If no disease is detected, indicate that the plant appears healthy.
      `;

      const analysisResult = await InvokeLLM({
        prompt,
        file_urls: [file_url],
        response_json_schema: {
          type: "object",
          properties: {
            crop_type: { type: "string" },
            detected_disease: { type: "string" },
            confidence_score: { type: "number" },
            severity: { 
              type: "string", 
              enum: ["mild", "moderate", "severe", "none"] 
            },
            treatment_suggestions: {
              type: "array",
              items: { type: "string" }
            },
            prevention_tips: {
              type: "array", 
              items: { type: "string" }
            },
            is_healthy: { type: "boolean" }
          }
        }
      });

      // Save the detection result (created_by is auto-added)
      const detectionRecord = await DiseaseDetectionEntity.create({
        image_url: file_url,
        crop_type: analysisResult.crop_type,
        detected_disease: analysisResult.detected_disease || "No disease detected",
        confidence_score: analysisResult.confidence_score,
        severity: analysisResult.severity === "none" ? "mild" : analysisResult.severity,
        treatment_suggestions: analysisResult.treatment_suggestions || [],
        prevention_tips: analysisResult.prevention_tips || [],
        detection_date: new Date().toISOString().split('T')[0]
      });

      setResult({
        ...analysisResult,
        image_url: file_url,
        id: detectionRecord.id
      });

    } catch (error) {
      console.error("Error analyzing image:", error);
      setError("Failed to analyze the image. Please try again.");
    }

    setAnalyzing(false);
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-emerald-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-green-800 flex items-center justify-center gap-3 mb-2">
            <Bug className="w-8 h-8" />
            Crop Disease Detection
          </h1>
          <p className="text-green-600">Upload a photo of your crops for instant AI-powered disease analysis</p>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Upload Zone */}
              {!selectedImage ? (
                <ImageUploadZone onImageSelect={handleImageSelect} />
              ) : (
                <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="relative inline-block">
                        <img
                          src={imagePreview}
                          alt="Selected crop"
                          className="max-w-md w-full rounded-lg shadow-lg"
                        />
                        <Badge className="absolute top-2 right-2 bg-green-600">
                          Ready for Analysis
                        </Badge>
                      </div>
                      
                      <div className="flex justify-center gap-3">
                        <Button
                          variant="outline"
                          onClick={resetAnalysis}
                          className="border-green-300 text-green-700 hover:bg-green-50"
                        >
                          Choose Different Image
                        </Button>
                        <Button
                          onClick={analyzeImage}
                          disabled={analyzing}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {analyzing ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <Bug className="w-4 h-4 mr-2" />
                              Analyze for Diseases
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* How it works */}
              <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-green-800">How Disease Detection Works</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Camera className="w-8 h-8 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-green-800 mb-2">1. Upload Image</h3>
                      <p className="text-green-600 text-sm">Take a clear photo of affected crop leaves or stems</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Bug className="w-8 h-8 text-purple-600" />
                      </div>
                      <h3 className="font-semibold text-green-800 mb-2">2. AI Analysis</h3>
                      <p className="text-green-600 text-sm">Our AI examines the image for disease patterns</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-green-800 mb-2">3. Get Results</h3>
                      <p className="text-green-600 text-sm">Receive diagnosis with treatment recommendations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <DiseaseResult 
                result={result} 
                onNewAnalysis={resetAnalysis}
                originalImage={imagePreview}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}