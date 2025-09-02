import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Download, Save, QrCode, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";

const GenerateBarcode = () => {
  const [basicIdentification, setBasicIdentification] = useState({
    componentName: '',
    componentCategory: '',
    uniqueComponentId: ''
  });

  const [manufacturingSpec, setManufacturingSpec] = useState({
    manufacturerName: '',
    dateOfManufacture: '',
    materialSpecification: ''
  });

  const [procurementInventory, setProcurementInventory] = useState({
    purchaseOrderNumber: '',
    supplierName: '',
    warrantyPeriod: ''
  });

  const [usageDeployment, setUsageDeployment] = useState({
    assignedRailwayZone: '',
    currentStatus: ''
  });

  const [maintenanceLifecycle, setMaintenanceLifecycle] = useState({
    nextInspectionDate: '',
    maintenanceHistoryId: '',
    expectedLifespan: ''
  });

  const [generatedBarcode, setGeneratedBarcode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSaveSection = (sectionName: string) => {
    console.log(`Saving ${sectionName} section`);
    // Add save logic here
  };

  const isFormComplete = () => {
    return (
      basicIdentification.componentName &&
      basicIdentification.componentCategory &&
      basicIdentification.uniqueComponentId &&
      manufacturingSpec.manufacturerName &&
      manufacturingSpec.dateOfManufacture &&
      manufacturingSpec.materialSpecification &&
      procurementInventory.purchaseOrderNumber &&
      procurementInventory.supplierName &&
      procurementInventory.warrantyPeriod &&
      usageDeployment.assignedRailwayZone &&
      usageDeployment.currentStatus &&
      maintenanceLifecycle.nextInspectionDate &&
      maintenanceLifecycle.maintenanceHistoryId &&
      maintenanceLifecycle.expectedLifespan
    );
  };

  const generateUniqueBarcode = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    const componentPrefix = basicIdentification.componentCategory.substring(0, 3).toUpperCase();
    return `${componentPrefix}-${basicIdentification.uniqueComponentId}-${random}-${timestamp}`;
  };

  const generateBarcodePattern = (barcodeData: string) => {
    // Create a deterministic pattern based on the barcode data
    const seed = barcodeData.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const pattern = [];
    
    // Generate exactly 23 bars
    for (let i = 0; i < 23; i++) {
      let heightAbove, heightBelow;
      
      if (i === 0 || i === 22) {
        // First and last bars: 1 unit height (0.5 above/below center)
        heightAbove = 4; // 0.5 units * 8px per unit = 4px
        heightBelow = 4;
      } else if (i === 11) {
        // 12th bar (index 11): 9 unit height (4.5 above/below center)
        heightAbove = 36; // 4.5 units * 8px per unit = 36px
        heightBelow = 36;
      } else {
        // Other bars: varying heights between 1-9 units
        const value = (seed + i * 7) % 100;
        const units = 1 + (value % 8); // 1-8 units
        const pixelsPerUnit = 8;
        const totalHeight = units * pixelsPerUnit;
        heightAbove = totalHeight / 2;
        heightBelow = totalHeight / 2;
      }
      
      pattern.push({ heightAbove, heightBelow });
    }
    
    return pattern;
  };

  const handleGenerateBarcode = async () => {
    if (!isFormComplete()) {
      alert('Please fill in all required fields before generating barcode.');
      return;
    }

    setIsGenerating(true);
    // Simulate barcode generation process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const barcodeData = generateUniqueBarcode();
    setGeneratedBarcode(barcodeData);
    
    // Store component data in localStorage for scanning lookup
    const componentData = {
      componentName: basicIdentification.componentName,
      componentCategory: basicIdentification.componentCategory,
      uniqueComponentId: basicIdentification.uniqueComponentId,
      manufacturerName: manufacturingSpec.manufacturerName,
      assignedRailwayZone: usageDeployment.assignedRailwayZone,
      currentStatus: usageDeployment.currentStatus,
      lastMaintenance: manufacturingSpec.dateOfManufacture,
      nextInspection: maintenanceLifecycle.nextInspectionDate
    };
    
    // Store in localStorage with barcode as key
    const existingData = JSON.parse(localStorage.getItem('componentDatabase') || '{}');
    existingData[barcodeData] = componentData;
    localStorage.setItem('componentDatabase', JSON.stringify(existingData));
    
    setIsGenerating(false);
  };

  const handleDownloadPDF = () => {
    if (!generatedBarcode) return;

    // Create PDF content
    const pdfContent = `
Railway Component Barcode Report
================================

Component Details:
- Component Name: ${basicIdentification.componentName}
- Component Category: ${basicIdentification.componentCategory}
- Unique Component ID: ${basicIdentification.uniqueComponentId}

Manufacturing & Specification:
- Manufacturer Name: ${manufacturingSpec.manufacturerName}
- Date of Manufacture: ${manufacturingSpec.dateOfManufacture}
- Material Specification: ${manufacturingSpec.materialSpecification}

Procurement & Inventory:
- Purchase Order Number: ${procurementInventory.purchaseOrderNumber}
- Supplier Name: ${procurementInventory.supplierName}
- Warranty Period: ${procurementInventory.warrantyPeriod}

Usage & Deployment:
- Assigned Railway Zone: ${usageDeployment.assignedRailwayZone}
- Current Status: ${usageDeployment.currentStatus}

Maintenance & Lifecycle:
- Next Inspection Date: ${maintenanceLifecycle.nextInspectionDate}
- Maintenance History ID: ${maintenanceLifecycle.maintenanceHistoryId}
- Expected Lifespan: ${maintenanceLifecycle.expectedLifespan}

Generated Barcode: ${generatedBarcode}
Generated on: ${new Date().toLocaleString()}
    `;

    // Create and download PDF-like text file (for demonstration)
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${basicIdentification.componentName.replace(/\s+/g, '_')}_Barcode_Report.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleDownloadExcel = () => {
    if (!generatedBarcode) return;

    // Create CSV content (Excel-compatible)
    const csvContent = `Field,Value
Component Name,${basicIdentification.componentName}
Component Category,${basicIdentification.componentCategory}
Unique Component ID,${basicIdentification.uniqueComponentId}
Manufacturer Name,${manufacturingSpec.manufacturerName}
Date of Manufacture,${manufacturingSpec.dateOfManufacture}
Material Specification,${manufacturingSpec.materialSpecification}
Purchase Order Number,${procurementInventory.purchaseOrderNumber}
Supplier Name,${procurementInventory.supplierName}
Warranty Period,${procurementInventory.warrantyPeriod}
Assigned Railway Zone,${usageDeployment.assignedRailwayZone}
Current Status,${usageDeployment.currentStatus}
Next Inspection Date,${maintenanceLifecycle.nextInspectionDate}
Maintenance History ID,${maintenanceLifecycle.maintenanceHistoryId}
Expected Lifespan,${maintenanceLifecycle.expectedLifespan}
Generated Barcode,${generatedBarcode}
Generated On,${new Date().toLocaleString()}`;

    // Create and download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${basicIdentification.componentName.replace(/\s+/g, '_')}_Barcode_Data.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleDownloadPNG = () => {
    if (!generatedBarcode) return;

    // Create canvas element
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Generate barcode pattern
    const pattern = generateBarcodePattern(generatedBarcode);
    const barWidth = 8;
    const barSpacing = 2;
    
    // Calculate canvas dimensions based on barcode
    const canvasWidth = pattern.length * (barWidth + barSpacing) - barSpacing + 40; // 20px padding on each side
    const maxBarHeight = Math.max(...pattern.map(bar => Math.max(bar.heightAbove, bar.heightBelow)));
    const canvasHeight = maxBarHeight * 2 + 40; // Total bar height + 20px padding top/bottom
    
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw barcode bars
    ctx.fillStyle = '#000000';
    const startX = 20; // Left padding
    const centerY = canvasHeight / 2;
    
    pattern.forEach((bar, index) => {
      const x = startX + index * (barWidth + barSpacing);
      
      // Draw bar above center line
      ctx.fillRect(x, centerY - bar.heightAbove, barWidth, bar.heightAbove);
      
      // Draw bar below center line
      ctx.fillRect(x, centerY, barWidth, bar.heightBelow);
    });

    // Convert canvas to blob and download
    canvas.toBlob((blob) => {
      if (!blob) return;
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${basicIdentification.componentName.replace(/\s+/g, '_')}_Barcode.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 'image/png');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Generate Barcode</h1>
          <p className="text-muted-foreground">Fill in the component details to generate a barcode</p>
        </div>

        {/* Basic Identification Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-pink-600">Basic Identification</CardTitle>
            <CardDescription>Component name, category, and unique ID</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="componentName">Component Name</Label>
                <Input
                  id="componentName"
                  value={basicIdentification.componentName}
                  onChange={(e) => setBasicIdentification({...basicIdentification, componentName: e.target.value})}
                  placeholder="Enter component name"
                />
              </div>
              <div>
                <Label htmlFor="componentCategory">Component Category</Label>
                <Input
                  id="componentCategory"
                  value={basicIdentification.componentCategory}
                  onChange={(e) => setBasicIdentification({...basicIdentification, componentCategory: e.target.value})}
                  placeholder="Enter component category"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="uniqueComponentId">Unique Component ID</Label>
              <Input
                id="uniqueComponentId"
                value={basicIdentification.uniqueComponentId}
                onChange={(e) => setBasicIdentification({...basicIdentification, uniqueComponentId: e.target.value})}
                placeholder="Enter unique component ID"
              />
            </div>
            <Button onClick={() => handleSaveSection('Basic Identification')} className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Manufacturing and Specification Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-pink-600">Manufacturing and Specification</CardTitle>
            <CardDescription>Manufacturer details and material specifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="manufacturerName">Manufacturer Name</Label>
                <Input
                  id="manufacturerName"
                  value={manufacturingSpec.manufacturerName}
                  onChange={(e) => setManufacturingSpec({...manufacturingSpec, manufacturerName: e.target.value})}
                  placeholder="Enter manufacturer name"
                />
              </div>
              <div>
                <Label htmlFor="dateOfManufacture">Date of Manufacture</Label>
                <Input
                  id="dateOfManufacture"
                  type="date"
                  value={manufacturingSpec.dateOfManufacture}
                  onChange={(e) => setManufacturingSpec({...manufacturingSpec, dateOfManufacture: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="materialSpecification">Material Specification/Grade</Label>
              <Input
                id="materialSpecification"
                value={manufacturingSpec.materialSpecification}
                onChange={(e) => setManufacturingSpec({...manufacturingSpec, materialSpecification: e.target.value})}
                placeholder="Enter material specification or grade"
              />
            </div>
            <Button onClick={() => handleSaveSection('Manufacturing and Specification')} className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Procurement and Inventory Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-pink-600">Procurement and Inventory</CardTitle>
            <CardDescription>Purchase order, supplier, and warranty information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="purchaseOrderNumber">Purchase Order Number</Label>
                <Input
                  id="purchaseOrderNumber"
                  value={procurementInventory.purchaseOrderNumber}
                  onChange={(e) => setProcurementInventory({...procurementInventory, purchaseOrderNumber: e.target.value})}
                  placeholder="Enter purchase order number"
                />
              </div>
              <div>
                <Label htmlFor="supplierName">Supplier Name</Label>
                <Input
                  id="supplierName"
                  value={procurementInventory.supplierName}
                  onChange={(e) => setProcurementInventory({...procurementInventory, supplierName: e.target.value})}
                  placeholder="Enter supplier name"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="warrantyPeriod">Warranty Period</Label>
              <Input
                id="warrantyPeriod"
                value={procurementInventory.warrantyPeriod}
                onChange={(e) => setProcurementInventory({...procurementInventory, warrantyPeriod: e.target.value})}
                placeholder="Enter warranty period"
              />
            </div>
            <Button onClick={() => handleSaveSection('Procurement and Inventory')} className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Usage and Deployment Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-pink-600">Usage and Deployment</CardTitle>
            <CardDescription>Railway zone assignment and current status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="assignedRailwayZone">Assigned Railway Zone/Division</Label>
                <Input
                  id="assignedRailwayZone"
                  value={usageDeployment.assignedRailwayZone}
                  onChange={(e) => setUsageDeployment({...usageDeployment, assignedRailwayZone: e.target.value})}
                  placeholder="Enter assigned railway zone/division"
                />
              </div>
              <div>
                <Label htmlFor="currentStatus">Current Status</Label>
                <Input
                  id="currentStatus"
                  value={usageDeployment.currentStatus}
                  onChange={(e) => setUsageDeployment({...usageDeployment, currentStatus: e.target.value})}
                  placeholder="In stock/In use/Under repair/Scrap"
                />
              </div>
            </div>
            <Button onClick={() => handleSaveSection('Usage and Deployment')} className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Maintenance and Lifecycle Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-pink-600">Maintenance and Lifecycle</CardTitle>
            <CardDescription>Inspection dates, maintenance history, and lifecycle information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nextInspectionDate">Next Inspection Date</Label>
                <Input
                  id="nextInspectionDate"
                  type="date"
                  value={maintenanceLifecycle.nextInspectionDate}
                  onChange={(e) => setMaintenanceLifecycle({...maintenanceLifecycle, nextInspectionDate: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="maintenanceHistoryId">Maintenance History ID</Label>
                <Input
                  id="maintenanceHistoryId"
                  value={maintenanceLifecycle.maintenanceHistoryId}
                  onChange={(e) => setMaintenanceLifecycle({...maintenanceLifecycle, maintenanceHistoryId: e.target.value})}
                  placeholder="Enter maintenance history ID"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="expectedLifespan">Expected Lifespan</Label>
              <Input
                id="expectedLifespan"
                value={maintenanceLifecycle.expectedLifespan}
                onChange={(e) => setMaintenanceLifecycle({...maintenanceLifecycle, expectedLifespan: e.target.value})}
                placeholder="Enter expected lifespan"
              />
            </div>
            <Button onClick={() => handleSaveSection('Maintenance and Lifecycle')} className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Generate Barcode Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-green-600">Generate Barcode</CardTitle>
            <CardDescription>Generate a unique barcode for this component</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <Button 
                onClick={handleGenerateBarcode} 
                disabled={!isFormComplete() || isGenerating}
                size="lg"
                className="mb-4"
              >
                {isGenerating ? (
                  <>
                    <QrCode className="mr-2 h-4 w-4 animate-pulse" />
                    Generating Barcode...
                  </>
                ) : (
                  <>
                    <QrCode className="mr-2 h-4 w-4" />
                    Generate Unique Barcode
                  </>
                )}
              </Button>
              
              {!isFormComplete() && (
                <p className="text-sm text-muted-foreground">
                  Please fill in all required fields to generate barcode
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Generated Barcode Display */}
        {generatedBarcode && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-700 flex items-center">
                <CheckCircle className="mr-2 h-5 w-5" />
                Barcode Generated Successfully
              </CardTitle>
              <CardDescription>Your unique component barcode is ready</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                {/* Barcode Visual Representation */}
                <div className="bg-white p-6 border-2 border-dashed border-gray-300 rounded-lg">
                  <div className="font-mono text-lg font-bold mb-4">{generatedBarcode}</div>
                  <div className="flex justify-center items-center">
                    {/* Center-referenced barcode visual */}
                    <div className="relative">
                      {/* Center reference line (invisible but used for alignment) */}
                      <div className="absolute left-0 right-0 h-px bg-transparent" style={{top: '50%'}}></div>
                      
                      {/* Barcode bars */}
                      <div className="flex space-x-1 items-center">
                        {generateBarcodePattern(generatedBarcode).map((bar, i) => (
                          <div key={i} className="relative">
                            {/* Bar extending above center */}
                            <div 
                              className="w-1 bg-black absolute bottom-0"
                              style={{ height: `${bar.heightAbove}px` }}
                            />
                            {/* Bar extending below center */}
                            <div 
                              className="w-1 bg-black absolute top-0"
                              style={{ height: `${bar.heightBelow}px` }}
                            />
                            {/* Spacer to maintain proper height */}
                            <div 
                              className="w-1"
                              style={{ height: `${Math.max(bar.heightAbove, bar.heightBelow)}px` }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Component Summary */}
                <div className="bg-white p-4 rounded-lg border text-left">
                  <h4 className="font-semibold mb-2">Component Details:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <p><strong>Name:</strong> {basicIdentification.componentName}</p>
                    <p><strong>Category:</strong> {basicIdentification.componentCategory}</p>
                    <p><strong>ID:</strong> {basicIdentification.uniqueComponentId}</p>
                    <p><strong>Manufacturer:</strong> {manufacturingSpec.manufacturerName}</p>
                    <p><strong>Zone:</strong> {usageDeployment.assignedRailwayZone}</p>
                    <p><strong>Status:</strong> {usageDeployment.currentStatus}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Download Section */}
        <Card>
          <CardHeader>
            <CardTitle>Download Options</CardTitle>
            <CardDescription>Export your barcode data in different formats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                onClick={handleDownloadPDF}
                disabled={!generatedBarcode}
                className="flex items-center"
              >
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <Button 
                onClick={handleDownloadExcel}
                disabled={!generatedBarcode}
                variant="outline"
                className="flex items-center"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Excel
              </Button>
              <Button 
                onClick={handleDownloadPNG}
                disabled={!generatedBarcode}
                variant="secondary"
                className="flex items-center"
              >
                <Download className="mr-2 h-4 w-4" />
                Download PNG
              </Button>
            </div>
            {!generatedBarcode && (
              <p className="text-sm text-muted-foreground text-center mt-2">
                Generate a barcode first to enable downloads
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GenerateBarcode;
