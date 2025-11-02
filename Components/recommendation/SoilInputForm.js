
import React, { useState } from "react";
import { SoilData } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { TestTube, Save } from "lucide-react";

export default function SoilInputForm({ onSave }) {
  const [formData, setFormData] = useState({
    ph_level: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    organic_matter: "",
    moisture: "",
    temperature: "",
    test_date: new Date().toISOString().split('T')[0]
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      // created_by will be auto-added by the SDK
      const soilData = await SoilData.create({
        ...Object.fromEntries(
          Object.entries(formData).map(([key, value]) => [
            key,
            ['ph_level', 'nitrogen', 'phosphorus', 'potassium', 'organic_matter', 'moisture', 'temperature'].includes(key)
              ? parseFloat(value) || 0
              : value
          ])
        )
      });
      
      onSave(soilData);
      // Reset form
      setFormData({
        ph_level: "", nitrogen: "", phosphorus: "", potassium: "", 
        organic_matter: "", moisture: "", temperature: "",
        test_date: new Date().toISOString().split('T')[0]
      });

    } catch (error) {
      console.error("Error saving soil data:", error);
    }
    
    setSaving(false);
  };

  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
          <TestTube className="w-5 h-5" />
          Add Your Soil Test Data
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ph_level">pH Level</Label>
              <Input
                id="ph_level"
                type="number"
                step="0.1"
                placeholder="6.0 - 8.0"
                value={formData.ph_level}
                onChange={(e) => handleChange('ph_level', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nitrogen">Nitrogen (mg/kg)</Label>
              <Input
                id="nitrogen"
                type="number"
                placeholder="e.g. 45"
                value={formData.nitrogen}
                onChange={(e) => handleChange('nitrogen', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phosphorus">Phosphorus (mg/kg)</Label>
              <Input
                id="phosphorus"
                type="number"
                placeholder="e.g. 25"
                value={formData.phosphorus}
                onChange={(e) => handleChange('phosphorus', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="potassium">Potassium (mg/kg)</Label>
              <Input
                id="potassium"
                type="number"
                placeholder="e.g. 180"
                value={formData.potassium}
                onChange={(e) => handleChange('potassium', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="organic_matter">Organic Matter (%)</Label>
              <Input
                id="organic_matter"
                type="number"
                step="0.1"
                placeholder="e.g. 3.5"
                value={formData.organic_matter}
                onChange={(e) => handleChange('organic_matter', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="moisture">Moisture (%)</Label>
              <Input
                id="moisture"
                type="number"
                placeholder="e.g. 25"
                value={formData.moisture}
                onChange={(e) => handleChange('moisture', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="temperature">Soil Temperature (°C)</Label>
              <Input
                id="temperature"
                type="number"
                placeholder="e.g. 22"
                value={formData.temperature}
                onChange={(e) => handleChange('temperature', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="test_date">Test Date</Label>
              <Input
                id="test_date"
                type="date"
                value={formData.test_date}
                onChange={(e) => handleChange('test_date', e.target.value)}
                required
              />
            </div>
          </div>
          
          <Button 
            type="submit" 
            disabled={saving}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {saving ? (
              <>
                <TestTube className="w-4 h-4 mr-2 animate-pulse" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Soil Data
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
