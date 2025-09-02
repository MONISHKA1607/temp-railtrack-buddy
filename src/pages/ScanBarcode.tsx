import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Upload, Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";

const ScanBarcode = () => {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const getStoredComponentData = () => {
    return JSON.parse(localStorage.getItem('componentDatabase') || '{}');
  };

  const mockComponentData = {
    'RAI-RTB001-A7X9K2-1704123456789': {
      componentName: 'Railway Track Bolt',
      componentCategory: 'Track Hardware',
      uniqueComponentId: 'RTB001',
      manufacturerName: 'Indian Railway Steel Ltd',
      assignedRailwayZone: 'Central Railway - Mumbai',
      currentStatus: 'In Service',
      lastMaintenance: '15/01/2024',
      nextInspection: '15/07/2024'
    },
    'ENG-LOC001-B8Y7K3-1704123456790': {
      componentName: 'Locomotive Engine Block',
      componentCategory: 'Engine Components',
      uniqueComponentId: 'LOC001',
      manufacturerName: 'Bharat Heavy Electricals Ltd',
      assignedRailwayZone: 'Western Railway - Ahmedabad',
      currentStatus: 'Under Maintenance',
      lastMaintenance: '10/02/2024',
      nextInspection: '10/08/2024'
    }
  };

  const simulateBarcodeDetection = (imageData?: string) => {
    // First check stored component database
    const storedData = getStoredComponentData();
    const storedBarcodes = Object.keys(storedData);
    
    if (storedBarcodes.length > 0) {
      // Return a random stored barcode to simulate detection
      return storedBarcodes[Math.floor(Math.random() * storedBarcodes.length)];
    }
    
    // Fallback to mock data if no stored components
    const mockBarcodes = Object.keys(mockComponentData);
    const detectedBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)];
    return detectedBarcode;
  };

  const handleCameraScan = async () => {
    setIsScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
      setIsScanning(false);
    }
  };

  const captureAndScan = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        
        // Simulate barcode detection
        const detectedBarcode = simulateBarcodeDetection();
        setScanResult(detectedBarcode);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // Simulate barcode detection from uploaded image
        const detectedBarcode = simulateBarcodeDetection(e.target?.result as string);
        setScanResult(detectedBarcode);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleManualEntry = () => {
    setShowManualEntry(true);
  };

  const submitManualCode = () => {
    if (manualCode.trim()) {
      setScanResult(manualCode.trim());
      setShowManualEntry(false);
      setManualCode('');
    }
  };

  const getComponentInfo = (barcode: string) => {
    // First check stored component database (from generated barcodes)
    const storedData = getStoredComponentData();
    if (storedData[barcode]) {
      return storedData[barcode];
    }
    
    // Fallback to mock data
    return mockComponentData[barcode as keyof typeof mockComponentData] || {
      componentName: 'Unknown Component',
      componentCategory: 'Unknown',
      uniqueComponentId: 'N/A',
      manufacturerName: 'Unknown',
      assignedRailwayZone: 'Unknown',
      currentStatus: 'Unknown',
      lastMaintenance: 'N/A',
      nextInspection: 'N/A'
    };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Scan Barcode</h1>
          <p className="text-muted-foreground">Scan or upload a barcode to retrieve component information</p>
        </div>

        {!isScanning && !showManualEntry && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Camera Scan */}
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={handleCameraScan}>
              <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Camera className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Camera Scan</CardTitle>
                <CardDescription>Use your device camera to scan a barcode</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={handleCameraScan}>
                  Start Camera Scan
                </Button>
              </CardContent>
            </Card>

            {/* Upload Image */}
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={handleFileUpload}>
              <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Upload Image</CardTitle>
                <CardDescription>Upload an image containing a barcode</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" onClick={handleFileUpload}>
                  Upload Image
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </CardContent>
            </Card>

            {/* Manual Entry */}
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={handleManualEntry}>
              <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Manual Entry</CardTitle>
                <CardDescription>Enter barcode number manually</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" onClick={handleManualEntry}>
                  Enter Manually
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Camera Scanner */}
        {isScanning && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Camera Scanner</CardTitle>
                <Button variant="outline" size="sm" onClick={stopCamera}>
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
              <CardDescription>Position the barcode within the camera view</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <video
                  ref={videoRef}
                  className="w-full max-w-md mx-auto rounded-lg border"
                  autoPlay
                  playsInline
                />
                <canvas ref={canvasRef} className="hidden" />
                <div className="mt-4 text-center">
                  <Button onClick={captureAndScan}>
                    <Camera className="h-4 w-4 mr-2" />
                    Capture & Scan
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Manual Entry */}
        {showManualEntry && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Manual Entry</CardTitle>
                <Button variant="outline" size="sm" onClick={() => setShowManualEntry(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </div>
              <CardDescription>Enter the barcode number manually</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="manual-code">Barcode Number</Label>
                  <Input
                    id="manual-code"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    placeholder="Enter barcode number (e.g., RAI-RTB001-A7X9K2-1704123456789)"
                  />
                </div>
                <Button onClick={submitManualCode} disabled={!manualCode.trim()}>
                  <Search className="h-4 w-4 mr-2" />
                  Search Component
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Scan Result */}
        {scanResult && (
          <Card>
            <CardHeader>
              <CardTitle>Scan Result</CardTitle>
              <CardDescription>Component information retrieved from barcode</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg mb-4">
                <p className="font-mono text-sm">{scanResult}</p>
              </div>
              {(() => {
                const componentInfo = getComponentInfo(scanResult);
                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p><strong>Component Name:</strong> {componentInfo.componentName}</p>
                      <p><strong>Category:</strong> {componentInfo.componentCategory}</p>
                      <p><strong>Component ID:</strong> {componentInfo.uniqueComponentId}</p>
                      <p><strong>Manufacturer:</strong> {componentInfo.manufacturerName}</p>
                    </div>
                    <div className="space-y-2">
                      <p><strong>Railway Zone:</strong> {componentInfo.assignedRailwayZone}</p>
                      <p><strong>Status:</strong> {componentInfo.currentStatus}</p>
                      <p><strong>Last Maintenance:</strong> {componentInfo.lastMaintenance}</p>
                      <p><strong>Next Inspection:</strong> {componentInfo.nextInspection}</p>
                    </div>
                  </div>
                );
              })()}
              <div className="mt-6 flex gap-3">
                <Button onClick={() => setScanResult(null)} variant="outline">
                  Scan Another
                </Button>
                <Button>
                  View Full Details
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ScanBarcode;
