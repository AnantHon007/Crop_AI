import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Loader2 } from "lucide-react";

export default function UserInfoForm({ user, isEditing, onSave }) {
  const [formData, setFormData] = useState(user);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFormData(user);
  }, [user]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      location: { ...prev.location, [field]: value }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  if (!formData) return null;

  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-green-800">Farmer Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                value={formData.full_name || ''}
                onChange={(e) => handleChange('full_name', e.target.value)}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ''}
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={formData.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="farm_size">Farm Size (acres)</Label>
              <Input
                id="farm_size"
                type="number"
                value={formData.farm_size || ''}
                onChange={(e) => handleChange('farm_size', parseFloat(e.target.value))}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Farming Experience (years)</Label>
              <Input
                id="experience"
                type="number"
                value={formData.farming_experience || ''}
                onChange={(e) => handleChange('farming_experience', parseInt(e.target.value))}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">Preferred Language</Label>
              <Select
                value={formData.primary_language || 'english'}
                onValueChange={(value) => handleChange('primary_language', value)}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="hindi">Hindi</SelectItem>
                  <SelectItem value="bengali">Bengali</SelectItem>
                  <SelectItem value="tamil">Tamil</SelectItem>
                  <SelectItem value="telugu">Telugu</SelectItem>
                  <SelectItem value="marathi">Marathi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2 pt-4 border-t border-green-100">
            <Label>Location</Label>
            <div className="grid md:grid-cols-3 gap-4">
              <Input
                placeholder="State"
                value={formData.location?.state || ''}
                onChange={(e) => handleLocationChange('state', e.target.value)}
                disabled={!isEditing}
              />
              <Input
                placeholder="District"
                value={formData.location?.district || ''}
                onChange={(e) => handleLocationChange('district', e.target.value)}
                disabled={!isEditing}
              />
              <Input
                placeholder="Village"
                value={formData.location?.village || ''}
                onChange={(e) => handleLocationChange('village', e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </div>
          {isEditing && (
            <div className="flex justify-end">
              <Button type="submit" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}