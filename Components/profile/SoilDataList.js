import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TestTube2 } from 'lucide-react';
import { format } from 'date-fns';

export default function SoilDataList({ soilTests }) {
  if (!soilTests || soilTests.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-green-200">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-green-800 flex items-center gap-2">
          <TestTube2 className="w-5 h-5" />
          My Soil Test History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Test Date</TableHead>
              <TableHead>pH</TableHead>
              <TableHead>N</TableHead>
              <TableHead>P</TableHead>
              <TableHead>K</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {soilTests.map(test => (
              <TableRow key={test.id}>
                <TableCell>{format(new Date(test.test_date), 'PPP')}</TableCell>
                <TableCell>{test.ph_level}</TableCell>
                <TableCell>{test.nitrogen} mg/kg</TableCell>
                <TableCell>{test.phosphorus} mg/kg</TableCell>
                <TableCell>{test.potassium} mg/kg</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}