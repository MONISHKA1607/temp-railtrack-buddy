import { useState } from "react";
import { QrCode, Scan, Save, Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

interface ComponentDetails {
  componentName: string;
  componentCategory: string;
  uniqueComponentId: string;
  manufacturerName: string;
  dateOfManufacture: string;
  manualSpecification: string;
  purchaseOrderNumber: string;
  supplierName: string;
  warranty: string;
  assignedRailwayZone: string;
  currentStatus: string;
  nextInspectionDate: string;
  maintenanceHistoryId: string;
  expectedLifespan: string;
}

const BarcodeManagement = () => {
  const { toast } = useToast();
  const [componentDetails, setComponentDetails] = useState<ComponentDetails>({
    componentName: "",
    componentCategory: "",
    uniqueComponentId: "",
    manufacturerName: "",
    dateOfManufacture: "",
    manualSpecification: "",
    purchaseOrderNumber: "",
    supplierName: "",
    warranty: "",
    assignedRailwayZone: "",
    currentStatus: "",
    nextInspectionDate: "",
    maintenanceHistoryId: "",
    expectedLifespan: "",
  });

  const [generatedBarcode, setGeneratedBarcode] = useState<string>("");
  const [scannedData, setScannedData] = useState<string>("");

  const handleInputChange = (field: keyof ComponentDetails, value: string) => {
    setComponentDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateBarcode = () => {
    // Generate a unique barcode based on component details
    const barcodeData = JSON.stringify(componentDetails);
    const barcodeId = `IR-${componentDetails.uniqueComponentId}-${Date.now()}`;
    setGeneratedBarcode(barcodeId);
    
    toast({
      title: "Barcode Generated",
      description: `Barcode ${barcodeId} has been generated successfully.`,
    });
  };

  const saveComponentDetails = () => {
    // Save component details to local storage or database
    const savedComponents = JSON.parse(localStorage.getItem('railwayComponents') || '[]');
    const newComponent = {
      ...componentDetails,
      barcode: generatedBarcode,
      createdAt: new Date().toISOString()
    };
    savedComponents.push(newComponent);
    localStorage.setItem('railwayComponents', JSON.stringify(savedComponents));
    
    toast({
      title: "Component Saved",
      description: "Component details have been saved successfully.",
    });

    // Reset form
    setComponentDetails({
      componentName: "",
      componentCategory: "",
      uniqueComponentId: "",
      manufacturerName: "",
      dateOfManufacture: "",
      manualSpecification: "",
      purchaseOrderNumber: "",
      supplierName: "",
      warranty: "",
      assignedRailwayZone: "",
      currentStatus: "",
      nextInspectionDate: "",
      maintenanceHistoryId: "",
      expectedLifespan: "",
    });
    setGeneratedBarcode("");
  };

  const downloadBarcode = () => {
    if (!generatedBarcode) {
      toast({
        title: "No Barcode",
        description: "Please generate a barcode first.",
        variant: "destructive"
      });
      return;
    }

    // Create a simple text file with barcode data
    const element = document.createElement("a");
    const file = new Blob([`Barcode: ${generatedBarcode}\nComponent: ${componentDetails.componentName}`], {
      type: 'text/plain'
    });
    element.href = URL.createObjectURL(file);
    element.download = `barcode-${generatedBarcode}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const simulateScan = () => {
    // Simulate scanning a barcode (in real app, this would use camera)
    const mockScannedData = `IR-COMP001-${Date.now()}`;
    setScannedData(mockScannedData);
    
    // Try to find component details from saved data
    const savedComponents = JSON.parse(localStorage.getItem('railwayComponents') || '[]');
    const foundComponent = savedComponents.find((comp: any) => comp.barcode === mockScannedData);
    
    if (foundComponent) {
      setComponentDetails(foundComponent);
      toast({
        title: "Component Found",
        description: "Component details loaded from barcode scan.",
      });
    } else {
      toast({
        title: "Barcode Scanned",
        description: `Scanned barcode: ${mockScannedData}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Railway Component Barcode Management
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">
            Generate and manage barcodes for railway components with detailed tracking information.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Component Details Form */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <QrCode className="h-5 w-5 text-primary" />
                <span>Component Details</span>
              </CardTitle>
              <CardDescription>
                Enter all the required information for the railway component
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-4 sm:p-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="componentName" className="text-sm font-medium">Component Name</Label>
                  <Input
                    id="componentName"
                    value={componentDetails.componentName}
                    onChange={(e) => handleInputChange("componentName", e.target.value)}
                    placeholder="e.g., Signal Light"
                    className="text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="componentCategory" className="text-sm font-medium">Category</Label>
                  <Select
                    value={componentDetails.componentCategory}
                    onValueChange={(value) => handleInputChange("componentCategory", value)}
                  >
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="mechanical">Mechanical</SelectItem>
                      <SelectItem value="signaling">Signaling</SelectItem>
                      <SelectItem value="rolling-stock">Rolling Stock</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="uniqueComponentId">Unique Component ID</Label>
                <Input
                  id="uniqueComponentId"
                  value={componentDetails.uniqueComponentId}
                  onChange={(e) => handleInputChange("uniqueComponentId", e.target.value)}
                  placeholder="e.g., COMP001"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="manufacturerName" className="text-sm font-medium">Manufacturer</Label>
                  <Input
                    id="manufacturerName"
                    value={componentDetails.manufacturerName}
                    onChange={(e) => handleInputChange("manufacturerName", e.target.value)}
                    placeholder="Manufacturer name"
                    className="text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfManufacture" className="text-sm font-medium">Date of Manufacture</Label>
                  <Input
                    id="dateOfManufacture"
                    type="date"
                    value={componentDetails.dateOfManufacture}
                    onChange={(e) => handleInputChange("dateOfManufacture", e.target.value)}
                    className="text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="manualSpecification">Manual/Specification Grade</Label>
                <Textarea
                  id="manualSpecification"
                  value={componentDetails.manualSpecification}
                  onChange={(e) => handleInputChange("manualSpecification", e.target.value)}
                  placeholder="Enter manual reference or specification details"
                  rows={3}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="purchaseOrderNumber" className="text-sm font-medium">Purchase Order Number</Label>
                  <Input
                    id="purchaseOrderNumber"
                    value={componentDetails.purchaseOrderNumber}
                    onChange={(e) => handleInputChange("purchaseOrderNumber", e.target.value)}
                    placeholder="PO number"
                    className="text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supplierName" className="text-sm font-medium">Supplier Name</Label>
                  <Input
                    id="supplierName"
                    value={componentDetails.supplierName}
                    onChange={(e) => handleInputChange("supplierName", e.target.value)}
                    placeholder="Supplier name"
                    className="text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="warranty">Warranty Period</Label>
                <Input
                  id="warranty"
                  value={componentDetails.warranty}
                  onChange={(e) => handleInputChange("warranty", e.target.value)}
                  placeholder="e.g., 2 years"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assignedRailwayZone" className="text-sm font-medium">Assigned Railway Zone/Division</Label>
                  <Select
                    value={componentDetails.assignedRailwayZone}
                    onValueChange={(value) => handleInputChange("assignedRailwayZone", value)}
                  >
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="northern">Northern Railway</SelectItem>
                      <SelectItem value="southern">Southern Railway</SelectItem>
                      <SelectItem value="eastern">Eastern Railway</SelectItem>
                      <SelectItem value="western">Western Railway</SelectItem>
                      <SelectItem value="central">Central Railway</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentStatus" className="text-sm font-medium">Current Status</Label>
                  <Select
                    value={componentDetails.currentStatus}
                    onValueChange={(value) => handleInputChange("currentStatus", value)}
                  >
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="in-stock">In Stock</SelectItem>
                      <SelectItem value="in-use">In Use</SelectItem>
                      <SelectItem value="under-repair">Under Repair</SelectItem>
                      <SelectItem value="scrapped">Scrapped</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nextInspectionDate" className="text-sm font-medium">Next Inspection Date</Label>
                  <Input
                    id="nextInspectionDate"
                    type="date"
                    value={componentDetails.nextInspectionDate}
                    onChange={(e) => handleInputChange("nextInspectionDate", e.target.value)}
                    className="text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedLifespan" className="text-sm font-medium">Expected Lifespan</Label>
                  <Input
                    id="expectedLifespan"
                    value={componentDetails.expectedLifespan}
                    onChange={(e) => handleInputChange("expectedLifespan", e.target.value)}
                    placeholder="e.g., 10 years"
                    className="text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maintenanceHistoryId">Maintenance History ID</Label>
                <Input
                  id="maintenanceHistoryId"
                  value={componentDetails.maintenanceHistoryId}
                  onChange={(e) => handleInputChange("maintenanceHistoryId", e.target.value)}
                  placeholder="Maintenance tracking ID"
                />
              </div>
            </CardContent>
          </Card>

          {/* Barcode Operations */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <QrCode className="h-5 w-5 text-primary" />
                  <span>Generate Barcode</span>
                </CardTitle>
                <CardDescription>
                  Generate a unique barcode for this component
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-4 sm:p-6">
                <Button 
                  onClick={generateBarcode} 
                  className="w-full bg-gradient-primary hover:opacity-90 text-sm sm:text-base"
                  disabled={!componentDetails.componentName || !componentDetails.uniqueComponentId}
                >
                  <QrCode className="mr-2 h-4 w-4" />
                  Generate Barcode
                </Button>
                
                {generatedBarcode && (
                  <div className="p-3 sm:p-4 bg-accent rounded-lg">
                    <Label className="text-xs sm:text-sm font-medium">Generated Barcode:</Label>
                    <div className="mt-2 p-2 sm:p-3 bg-background rounded border font-mono text-xs sm:text-sm break-all">
                      {generatedBarcode}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 mt-3">
                      <Button onClick={downloadBarcode} variant="outline" size="sm" className="text-xs sm:text-sm">
                        <Download className="mr-1 h-3 w-3" />
                        Download
                      </Button>
                      <Button onClick={saveComponentDetails} size="sm" className="bg-gradient-secondary hover:opacity-90 text-xs sm:text-sm">
                        <Save className="mr-1 h-3 w-3" />
                        Save Component
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scan className="h-5 w-5 text-secondary" />
                  <span>Scan Barcode</span>
                </CardTitle>
                <CardDescription>
                  Scan existing barcodes to load component details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-4 sm:p-6">
                <Button 
                  onClick={simulateScan} 
                  variant="outline" 
                  className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-sm sm:text-base"
                >
                  <Scan className="mr-2 h-4 w-4" />
                  Simulate Scan
                </Button>
                
                {scannedData && (
                  <div className="p-3 sm:p-4 bg-accent rounded-lg">
                    <Label className="text-xs sm:text-sm font-medium">Scanned Barcode:</Label>
                    <div className="mt-2 p-2 sm:p-3 bg-background rounded border font-mono text-xs sm:text-sm break-all">
                      {scannedData}
                    </div>
                  </div>
                )}

                <div className="border-2 border-dashed border-border rounded-lg p-4 sm:p-6 text-center">
                  <Upload className="mx-auto h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground mb-2" />
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Camera scanning will be available in the production version
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarcodeManagement;