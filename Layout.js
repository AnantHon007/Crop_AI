import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, 
  Lightbulb, 
  Bug, 
  TrendingUp, 
  MessageCircle, 
  User,
  Sprout,
  Menu,
  X
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "Crop Recommendations",
    url: createPageUrl("Recommendations"),
    icon: Lightbulb,
  },
  {
    title: "Disease Detection",
    url: createPageUrl("DiseaseDetection"),
    icon: Bug,
  },
  {
    title: "Market Trends",
    url: createPageUrl("MarketTrends"),
    icon: TrendingUp,
  },
  {
    title: "AI Assistant",
    url: createPageUrl("AIAssistant"),
    icon: MessageCircle,
  },
  {
    title: "Profile",
    url: createPageUrl("Profile"),
    icon: User,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-green-50 to-emerald-50">
        <Sidebar className="border-r border-green-200 bg-white/80 backdrop-blur-sm">
          <SidebarHeader className="border-b border-green-200 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-green-800 text-lg">CropAI</h2>
                <p className="text-xs text-green-600">Smart Farming Assistant</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-2">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium text-green-700 uppercase tracking-wider px-2 py-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-green-100 hover:text-green-800 transition-all duration-200 rounded-xl mb-1 ${
                          location.pathname === item.url ? 'bg-green-100 text-green-800 shadow-sm' : 'text-green-700'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-3 py-3">
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-green-200 p-4">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-3 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Sprout className="w-4 h-4" />
                <span className="font-semibold text-sm">Farming Tip</span>
              </div>
              <p className="text-xs opacity-90">
                Test your soil regularly for better crop yields and sustainable farming.
              </p>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white/80 backdrop-blur-sm border-b border-green-200 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-green-100 p-2 rounded-lg transition-colors duration-200" />
              <div className="flex items-center gap-2">
                <Sprout className="w-6 h-6 text-green-600" />
                <h1 className="text-xl font-bold text-green-800">CropAI</h1>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}