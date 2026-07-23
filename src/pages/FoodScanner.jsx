import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../redux/slices/inventorySlice';
import { addNotification } from '../redux/slices/notificationsSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IoCloudUploadOutline, 
  IoCameraOutline, 
  IoSparklesOutline, 
  IoCheckmarkCircleOutline,
  IoAlertCircleOutline,
  IoLeafOutline,
  IoCloseOutline
} from 'react-icons/io5';

const FoodScanner = () => {
  const dispatch = useDispatch();
  
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  // Predefined mockup scan responses
  const mockScanResults = [
    { name: 'Organic Avocado', category: 'Fruits', quantity: 3, unit: 'pcs', confidence: 97.8, freshness: 85, expiryDays: 5, riskScore: 18 },
    { name: 'Fresh Strawberries', category: 'Fruits', quantity: 250, unit: 'g', confidence: 94.2, freshness: 62, expiryDays: 2, riskScore: 74 },
    { name: 'Sourdough Bread', category: 'Bakery', quantity: 1, unit: 'unit', confidence: 96.5, freshness: 78, expiryDays: 3, riskScore: 42 },
    { name: 'Whole Milk 1L', category: 'Dairy', quantity: 1, unit: 'unit', confidence: 99.1, freshness: 90, expiryDays: 7, riskScore: 10 }
  ];

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setupFilePreview(file);
    }
  };

  const setupFilePreview = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewImage(reader.result);
      setScanResult(null);
      setCameraActive(false);
    };
    reader.readAsDataURL(file);
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setupFilePreview(file);
    }
  };

  // Mock activation of the camera using a canvas fallback
  const startCamera = async () => {
    setCameraActive(true);
    setPreviewImage(null);
    setScanResult(null);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn("Webcam access rejected or unavailable, displaying simulation grid.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  const capturePhoto = () => {
    // Simulated capture: select a random food image mockup
    const foodStockPhotos = [
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80', // Avocado
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=500&q=80', // Strawberries
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80', // Bread
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80'  // Milk
    ];
    const randomIndex = Math.floor(Math.random() * foodStockPhotos.length);
    setPreviewImage(foodStockPhotos[randomIndex]);
    stopCamera();
  };

  const startAnalysis = () => {
    setIsScanning(true);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Select match details
            let matchResult = mockScanResults[Math.floor(Math.random() * mockScanResults.length)];
            // If image is avocado (index 0) or bread etc, matching based on preview if possible, but random works great for demo.
            setScanResult(matchResult);
            setIsScanning(false);
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const handleSaveToPantry = () => {
    if (!scanResult) return;
    
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + scanResult.expiryDays);
    
    const formattedExpiry = expiryDate.toISOString().split('T')[0];

    dispatch(addItem({
      name: scanResult.name,
      category: scanResult.category,
      quantity: scanResult.quantity,
      unit: scanResult.unit,
      expiryDate: formattedExpiry
    }));

    dispatch(addNotification({
      title: 'Item Added via Scanner',
      message: `${scanResult.name} was successfully scanned and added to your pantry list.`,
      type: 'system',
      urgency: 'low'
    }));

    // Reset scanner
    setPreviewImage(null);
    setScanResult(null);
    alert(`${scanResult.name} added to your Smart Inventory!`);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
          <IoSparklesOutline className="text-emerald-500 animate-pulse" /> AI Food Scanner
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Upload or capture images of food items. Our machine learning engine recognizes the food item, estimates freshness, and schedules smart expiry alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Scanner Panel (Left Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-6 shadow-xl relative overflow-hidden">
            {/* Visual scan light line inside scanning phase */}
            {isScanning && (
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-400 shadow-[0_0_15px_#10B981] animate-laser z-30"></div>
            )}

            {/* Main Interactive Screen */}
            <div className="relative aspect-video w-full bg-zinc-950 rounded-2xl overflow-hidden flex flex-col items-center justify-center border border-zinc-800">
              
              <AnimatePresence mode="wait">
                {/* 1. Camera live streaming mock */}
                {cameraActive && (
                  <motion.div 
                    key="camera"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      className="w-full h-full object-cover"
                    />
                    {/* Simulated camera grid overlay */}
                    <div className="absolute inset-0 bg-transparent grid grid-cols-3 grid-rows-3 opacity-30 border border-white/10 pointer-events-none">
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                      <div className="border border-white/10"></div>
                    </div>
                  </motion.div>
                )}

                {/* 2. Uploaded image preview */}
                {previewImage && !cameraActive && (
                  <motion.img
                    key="preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    src={previewImage}
                    alt="Pantry element preview"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

                {/* 3. Drag & Drop placeholder overlay */}
                {!previewImage && !cameraActive && (
                  <motion.div
                    key="upload-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center p-8 text-center space-y-4 cursor-pointer w-full h-full"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={triggerFileSelect}
                  >
                    <div className="p-4 bg-zinc-900 rounded-2xl text-emerald-500 border border-zinc-800 text-3xl">
                      <IoCloudUploadOutline />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-200">Drag food item photo here</p>
                      <p className="text-xs text-zinc-500 mt-1">Supports JPEG, PNG up to 10MB</p>
                    </div>
                    <button className="text-xs font-semibold text-emerald-400 hover:text-emerald-500">
                      Or select from local system &rarr;
                    </button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileChange} 
                      className="hidden" 
                      accept="image/*"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scanning status banner */}
              {isScanning && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center space-y-3 z-20">
                  <div className="w-12 h-12 rounded-full border-4 border-t-emerald-500 border-zinc-800 animate-spin"></div>
                  <span className="text-xs text-emerald-400 font-bold tracking-widest uppercase">Analyzing Pixels ({scanProgress}%)</span>
                </div>
              )}
            </div>

            {/* Actions Panel */}
            <div className="mt-6 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={startCamera}
                  disabled={isScanning}
                  className="bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 font-bold px-4 py-2.5 rounded-xl border border-zinc-200/20 text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                >
                  <IoCameraOutline className="text-base" /> Use Webcam
                </button>
                {cameraActive && (
                  <button
                    onClick={capturePhoto}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                  >
                    Capture Photo
                  </button>
                )}
                {(previewImage || cameraActive) && (
                  <button
                    onClick={() => {
                      stopCamera();
                      setPreviewImage(null);
                      setScanResult(null);
                    }}
                    className="p-2.5 rounded-xl border border-zinc-200/20 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                  >
                    <IoCloseOutline className="text-lg" />
                  </button>
                )}
              </div>

              {previewImage && !isScanning && (
                <button
                  onClick={startAnalysis}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <IoSparklesOutline /> Analyze Food Freshness
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Results Info Panel (Right Span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white">AI Scanner Output</h3>

          <AnimatePresence mode="wait">
            {scanResult ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="glassmorphism rounded-3xl border border-emerald-500/20 dark:border-emerald-500/10 p-5 shadow-xl space-y-5"
              >
                <div className="flex justify-between items-center pb-3 border-b border-zinc-200/50 dark:border-zinc-800/40">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Recognized Ingredient</span>
                    <h4 className="text-xl font-extrabold text-zinc-900 dark:text-white">{scanResult.name}</h4>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-500 rounded-full px-2.5 py-1 text-xs font-extrabold">
                    {scanResult.confidence}% match
                  </span>
                </div>

                {/* Score Indicators */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200/10">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">Category</span>
                    <span className="text-sm font-extrabold text-zinc-700 dark:text-zinc-200">{scanResult.category}</span>
                  </div>
                  <div className="p-3.5 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200/10">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">Confidence Rate</span>
                    <span className="text-sm font-extrabold text-emerald-500">{scanResult.confidence}%</span>
                  </div>
                  
                  {/* Freshness score */}
                  <div className="p-3.5 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200/10 col-span-2 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Freshness Index</span>
                      <span className={`text-xs font-bold ${scanResult.freshness > 75 ? 'text-emerald-500' : 'text-amber-500'}`}>
                        {scanResult.freshness}% ({scanResult.freshness > 75 ? 'Excellent' : 'Moderate'})
                      </span>
                    </div>
                    <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${scanResult.freshness}%` }}></div>
                    </div>
                  </div>

                  {/* Expiry and Risk */}
                  <div className="p-3.5 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200/10 text-left">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">Expiry Timeline</span>
                    <span className="text-sm font-extrabold text-orange-500">{scanResult.expiryDays} Days Left</span>
                  </div>
                  <div className="p-3.5 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-200/10 text-left">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">Waste Risk Score</span>
                    <span className={`text-sm font-extrabold ${scanResult.riskScore > 50 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {scanResult.riskScore}/100
                    </span>
                  </div>
                </div>

                {/* Confirm Action */}
                <button
                  onClick={handleSaveToPantry}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <IoCheckmarkCircleOutline className="text-lg" /> Save to Smart Inventory
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800/80 p-8 text-center space-y-4 flex flex-col items-center justify-center h-64"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/10 flex items-center justify-center text-zinc-400 text-2xl">
                  <IoLeafOutline />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400">Awaiting Scanner Input</p>
                  <p className="text-xs text-zinc-400 mt-1 max-w-xs leading-normal">
                    Select a photo or start the webcam stream to inspect grocery items.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default FoodScanner;
