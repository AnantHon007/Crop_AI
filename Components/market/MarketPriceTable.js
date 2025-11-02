import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { IndianRupee, ArrowUp, ArrowDown, Minus } from 'lucide-react';

export default function MarketPriceTable({ data, onSelectCrop, selectedCropId }) {
  const getTrendInfo = (trend) => {
    switch (trend) {
      case 'rising':
        return { icon: ArrowUp, color: 'text-green-600' };
      case 'falling':
        return { icon: ArrowDown, color: 'text-red-600' };
      default:
        return { icon: Minus, color: 'text-gray-600' };
    }
  };
  
  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
          <IndianRupee className="w-5 h-5" />
          Current Mandi Prices
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Crop</TableHead>
              <TableHead>Price (per Qtl)</TableHead>
              <TableHead>Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((crop) => {
              const trend = getTrendInfo(crop.price_trend);
              return (
                <TableRow 
                  key={crop.id} 
                  onClick={() => onSelectCrop(crop)}
                  className={`cursor-pointer transition-colors ${selectedCropId === crop.id ? 'bg-green-100' : 'hover:bg-green-50'}`}
                >
                  <TableCell className="font-medium">{crop.crop_name}</TableCell>
                  <TableCell>₹{crop.current_price.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`capitalize ${trend.color}`}>
                      <trend.icon className="w-3 h-3 mr-1" />
                      {crop.price_trend}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}