import React, { useState, useEffect } from "react";
import { User, SoilData } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { User as UserIcon, Save } from "lucide-react";

import SoilInputForm from "../components/recommendations/SoilInputForm";
import UserInfoForm from "../components/profile/UserInfoForm";
import SoilDataList from "../components/profile/SoilDataList";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [soilTests, setSoilTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      const userSoilTests = await SoilData.filter(
        { created_by: currentUser.email },
        "-test_date"
      );
      setSoilTests(userSoilTests);
    } catch (error) {
      console.error("Error loading profile:", error);
    }
    setLoading(false);
  };

  const handleUserUpdate = async (updatedData) => {
    if (!user) return;
    try {
      const updatedUser = await User.update(user.id, updatedData);
      setUser(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating user data:", error);
    }
  };

  const handleNewSoilData = (newSoilRecord) => {
    setSoilTests(prev => [newSoilRecord, ...prev]);
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-10 w-64" />
        <Card>
          <CardHeader><Skeleton className="h-8 w-48" /></CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-emerald-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold text-green-800 flex items-center gap-2">
            <UserIcon className="w-8 h-8" />
            My Profile
          </h1>
          <Button onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </div>

        <UserInfoForm 
          user={user} 
          isEditing={isEditing} 
          onSave={handleUserUpdate} 
        />

        <SoilDataList soilTests={soilTests} />

        <SoilInputForm 
          onSave={handleNewSoilData} 
        />
      </div>
    </div>
  );
}