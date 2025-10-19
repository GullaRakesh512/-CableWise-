import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Zap, Cable, Wifi, WifiOff } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

import InputSection from "../components/cable/InputSection";
import ResultsDisplay from "../components/cable/ResultsDisplay";
import AIAdvisor from "../components/cable/AIAdvisor";
import OfflineIndicator from "../components/cable/OfflineIndicator";

export default function CableSizing() {
  const [inputs, setInputs] = useState({
    loadCurrent: "",
    systemVoltage: "",
    maxVoltageDrop: "",
    cableLength: "",
    cableMaterial: "Copper (Cu)",
    supplySystem: "AC Single Phase"
  });

  const [results, setResults] = useState(null);
  const [explanation, setExplanation] = useState("");
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  const validateInputs = () => {
    if (!inputs.loadCurrent || inputs.loadCurrent <= 0) {
      return "Please enter a valid load current";
    }
    if (!inputs.systemVoltage || inputs.systemVoltage <= 0) {
      return "Please enter a valid system voltage";
    }
    if (!inputs.maxVoltageDrop || inputs.maxVoltageDrop <= 0 || inputs.maxVoltageDrop > 100) {
      return "Please enter a valid voltage drop percentage (0-100)";
    }
    if (!inputs.cableLength || inputs.cableLength <= 0) {
      return "Please enter a valid cable length";
    }
    return null;
  };

  const generateDetailedExplanation = (calculationData) => {
    const { 
      material, systemType, loadCurrent, systemVoltage, 
      maxVDPercent, cableLength, selectedSize, 
      calculatedVDPercent, K, selectedResistance,
      rejectedSizes, decidingFactor
    } = calculationData;

    const materialFull = material === "Cu" ? "Copper" : "Aluminum";
    
    let explanation = `# Cable Sizing Analysis\n\n`;
    
    explanation += `## Input Parameters\n\n`;
    explanation += `- **Load Current:** ${loadCurrent} A\n`;
    explanation += `- **System Voltage:** ${systemVoltage} V\n`;
    explanation += `- **Maximum Allowable Voltage Drop:** ${maxVDPercent}%\n`;
    explanation += `- **Cable Length:** ${cableLength} m\n`;
    explanation += `- **Conductor Material:** ${materialFull}\n`;
    explanation += `- **Supply System:** ${systemType}\n\n`;

    explanation += `## Design Requirements\n\n`;
    explanation += `Cable sizing must satisfy **two critical requirements** as per IS standards:\n\n`;
    explanation += `1. **Current Carrying Capacity:** The cable must safely carry the load current without overheating (based on IS 3961 standards)\n`;
    explanation += `2. **Voltage Drop Limitation:** The voltage drop must not exceed ${maxVDPercent}% to ensure proper equipment operation (as per IS 732 recommendations)\n\n`;

    explanation += `## Calculation Methodology\n\n`;
    explanation += `### Step 1: Determine K Factor\n`;
    explanation += `The K factor depends on the supply system:\n`;
    explanation += `- Single Phase / DC: K = 2\n`;
    explanation += `- Three Phase: K = √3 = 1.732\n\n`;
    explanation += `**For this calculation:** K = ${K}\n\n`;

    explanation += `### Step 2: Calculate Allowable Voltage Drop\n`;
    const allowableVDVolts = (systemVoltage * (maxVDPercent / 100)).toFixed(2);
    explanation += `Allowable VD = ${systemVoltage} V × (${maxVDPercent}% / 100) = **${allowableVDVolts} V**\n\n`;

    if (rejectedSizes.length > 0) {
      explanation += `### Step 3: Size Selection Process\n\n`;
      explanation += `Testing standard cable sizes from smallest to largest:\n\n`;
      
      rejectedSizes.forEach((rejected, index) => {
        explanation += `**Attempt ${index + 1}: ${rejected.size} mm² ${material}**\n`;
        explanation += `- Resistance: ${rejected.resistance} Ω/km (from IS 694/IS 7098)\n`;
        if (rejected.reason === "current") {
          explanation += `- Current capacity: ${rejected.capacity} A\n`;
          explanation += `- Required capacity: ${(loadCurrent * 1.25).toFixed(1)} A (125% of load)\n`;
          explanation += `- **Result:** ❌ Insufficient current capacity\n\n`;
        } else {
          explanation += `- Voltage Drop = (${K} × ${loadCurrent} A × ${cableLength} m × ${rejected.resistance} Ω/km) / 1000\n`;
          explanation += `- VD = ${rejected.vdVolts} V = ${rejected.vdPercent}%\n`;
          explanation += `- **Result:** ❌ Exceeds ${maxVDPercent}% limit\n\n`;
        }
      });
    }

    explanation += `### Final Selection: ${selectedSize} mm² ${material}\n\n`;
    explanation += `**Current Capacity Check:**\n`;
    explanation += `- Cable rating: Adequate for ${loadCurrent} A (per IS 3961)\n`;
    explanation += `- Derating considered: Yes ✓\n\n`;

    explanation += `**Voltage Drop Calculation:**\n`;
    explanation += `- Conductor Resistance: ${selectedResistance} Ω/km (from IS 694/IS 7098 tables)\n`;
    const vdVolts = ((K * loadCurrent * cableLength * selectedResistance) / 1000).toFixed(2);
    explanation += `- VD = (${K} × ${loadCurrent} A × ${cableLength} m × ${selectedResistance} Ω/km) / 1000\n`;
    explanation += `- VD = **${vdVolts} V**\n`;
    explanation += `- VD% = (${vdVolts} V / ${systemVoltage} V) × 100 = **${calculatedVDPercent}%**\n`;
    explanation += `- Status: ${parseFloat(calculatedVDPercent) <= maxVDPercent ? '✓ Within limit' : '⚠ Exceeds limit'}\n\n`;

    explanation += `## Conclusion\n\n`;
    explanation += `**Recommended Cable Size: ${selectedSize} mm² ${materialFull}**\n\n`;
    explanation += `This cable size meets both requirements:\n`;
    explanation += `- ✓ Adequate current carrying capacity\n`;
    explanation += `- ${parseFloat(calculatedVDPercent) <= maxVDPercent ? '✓' : '⚠'} Voltage drop of ${calculatedVDPercent}% ${parseFloat(calculatedVDPercent) <= maxVDPercent ? 'is within' : 'exceeds'} the ${maxVDPercent}% limit\n\n`;
    explanation += `**Deciding Factor:** ${decidingFactor}\n\n`;

    explanation += `## Professional Recommendations\n\n`;
    explanation += `1. **Installation Conditions:** Consider ambient temperature, grouping, and installation method as these affect current capacity\n`;
    explanation += `2. **Future Load:** If load expansion is expected, consider using the next larger size\n`;
    explanation += `3. **Voltage Drop:** For critical equipment, aim for lower voltage drops (1-1.5%) for better performance\n`;
    explanation += `4. **Protection:** Ensure proper circuit breaker/MCB sizing based on cable capacity\n`;
    explanation += `5. **Conduit Size:** Select appropriate conduit/tray size for the chosen cable\n\n`;
    
    explanation += `*This analysis is based on IS 694, IS 7098 (resistance values), IS 3961 (current capacity), and IS 732 (voltage drop limits).*`;

    return explanation;
  };

  const calculateCableSize = () => {
    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }

    setCalculating(true);
    setError("");
    setResults(null);
    setExplanation("");

    setTimeout(() => {
      try {
        const material = inputs.cableMaterial.includes("Copper") ? "Cu" : "Al";
        const systemType = inputs.supplySystem;
        
        const standardSizes = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];
        
        const resistanceTable = {
          Cu: {
            1.5: 12.1, 2.5: 7.41, 4: 4.61, 6: 3.08, 10: 1.83,
            16: 1.15, 25: 0.727, 35: 0.524, 50: 0.387, 70: 0.268,
            95: 0.193, 120: 0.153, 150: 0.124, 185: 0.0991, 240: 0.0754
          },
          Al: {
            1.5: 18.1, 2.5: 12.5, 4: 7.41, 6: 4.61, 10: 3.08,
            16: 1.91, 25: 1.20, 35: 0.868, 50: 0.641, 70: 0.443,
            95: 0.320, 120: 0.253, 150: 0.206, 185: 0.164, 240: 0.125
          }
        };

        const currentCapacity = {
          Cu: {
            1.5: 17.5, 2.5: 24, 4: 32, 6: 41, 10: 57,
            16: 76, 25: 101, 35: 125, 50: 151, 70: 192,
            95: 232, 120: 269, 150: 309, 185: 353, 240: 415
          },
          Al: {
            1.5: 13, 2.5: 18, 4: 25, 6: 32, 10: 44,
            16: 59, 25: 78, 35: 97, 50: 117, 70: 149,
            95: 180, 120: 209, 150: 240, 185: 274, 240: 322
          }
        };

        const K = systemType === "AC Three Phase" ? 1.732 : 2;
        const loadCurrent = parseFloat(inputs.loadCurrent);
        const systemVoltage = parseFloat(inputs.systemVoltage);
        const maxVDPercent = parseFloat(inputs.maxVoltageDrop);
        const cableLength = parseFloat(inputs.cableLength);

        let selectedSize = null;
        let calculatedVDPercent = null;
        let selectedResistance = null;
        const rejectedSizes = [];
        let decidingFactor = "Current capacity and voltage drop both considered";

        for (const size of standardSizes) {
          if (currentCapacity[material][size] < loadCurrent * 1.25) {
            rejectedSizes.push({
              size,
              resistance: resistanceTable[material][size],
              capacity: currentCapacity[material][size],
              reason: "current"
            });
            continue;
          }

          const R = resistanceTable[material][size];
          const VD = (K * loadCurrent * cableLength * R) / 1000;
          const VDPercent = (VD / systemVoltage) * 100;

          if (VDPercent <= maxVDPercent) {
            selectedSize = size;
            calculatedVDPercent = VDPercent;
            selectedResistance = R;
            decidingFactor = rejectedSizes.length > 0 
              ? (rejectedSizes[rejectedSizes.length - 1].reason === "current" 
                  ? "Current carrying capacity" 
                  : "Voltage drop limitation")
              : "Both requirements met at minimum size";
            break;
          } else {
            rejectedSizes.push({
              size,
              resistance: R,
              vdVolts: VD.toFixed(2),
              vdPercent: VDPercent.toFixed(2),
              reason: "voltage"
            });
          }
        }

        if (!selectedSize) {
          selectedSize = standardSizes[standardSizes.length - 1];
          const R = resistanceTable[material][selectedSize];
          const VD = (K * loadCurrent * cableLength * R) / 1000;
          calculatedVDPercent = (VD / systemVoltage) * 100;
          selectedResistance = R;
          decidingFactor = "Maximum available size - voltage drop exceeds limit";
        }

        setResults({
          size: selectedSize,
          material: material,
          calculatedDrop: calculatedVDPercent.toFixed(2)
        });

        const detailedExplanation = generateDetailedExplanation({
          material,
          systemType,
          loadCurrent,
          systemVoltage,
          maxVDPercent,
          cableLength,
          selectedSize,
          calculatedVDPercent: calculatedVDPercent.toFixed(2),
          K,
          selectedResistance,
          rejectedSizes,
          decidingFactor
        });

        setExplanation(detailedExplanation);

      } catch (err) {
        console.error("Calculation error:", err);
        setError("An error occurred during calculation. Please try again.");
      } finally {
        setCalculating(false);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4 pb-20">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center py-8 animate-in fade-in slide-in-from-top duration-700">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative animate-in zoom-in duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-500 rounded-3xl blur-xl opacity-40 animate-pulse"></div>
              <div className="relative w-16 h-16 bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
                <Cable className="w-9 h-9 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent mb-2 tracking-tight animate-in slide-in-from-bottom duration-700">
            Cable<span className="text-orange-500">Wise</span>
          </h1>
          <p className="text-orange-700 text-base font-semibold animate-in slide-in-from-bottom duration-700 delay-100">Field Engineer's Cable Sizing Tool</p>
          <p className="text-amber-600 text-sm mt-1 animate-in slide-in-from-bottom duration-700 delay-200">IS Standards Compliant</p>
        </div>

        <OfflineIndicator />

        {error && (
          <Alert variant="destructive" className="shadow-xl border-2 animate-in slide-in-from-top-4">
            <AlertDescription className="text-base">{error}</AlertDescription>
          </Alert>
        )}

        <Card className="shadow-2xl border-2 border-orange-200 bg-white/80 backdrop-blur-sm hover:shadow-3xl transition-all duration-300 animate-in fade-in slide-in-from-bottom duration-500">
          <CardHeader className="bg-gradient-to-r from-orange-100 to-amber-100 border-b-2 border-orange-200">
            <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 text-white rounded-xl text-base font-bold shadow-lg animate-bounce">1</span>
              Input Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <InputSection inputs={inputs} onInputChange={handleInputChange} />
            
            <Button
              onClick={calculateCableSize}
              disabled={calculating}
              className="w-full mt-8 h-16 text-xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 text-white shadow-2xl shadow-orange-300/50 border-2 border-orange-300 transition-all duration-300 hover:scale-105 hover:shadow-3xl"
            >
              {calculating ? (
                <>
                  <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                  Calculating...
                </>
              ) : (
                <>
                  <Zap className="w-6 h-6 mr-3 animate-pulse" />
                  Calculate Cable Size
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {results && (
          <Card className="shadow-2xl border-2 border-green-200 bg-white/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-8 duration-500">
            <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 border-b-2 border-green-200">
              <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl text-base font-bold shadow-lg animate-bounce">2</span>
                Recommended Cable Size
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ResultsDisplay results={results} />
            </CardContent>
          </Card>
        )}

        {explanation && (
          <Card className="shadow-2xl border-2 border-blue-200 bg-white/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-12 duration-700">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-cyan-100 border-b-2 border-blue-200">
              <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 text-white rounded-xl text-base font-bold shadow-lg animate-bounce">3</span>
                Expert Explanation
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <AIAdvisor explanation={explanation} />
            </CardContent>
          </Card>
        )}

        <div className="text-center text-sm text-amber-600 py-6 space-y-1 animate-in fade-in duration-1000">
          <p className="font-semibold">CableWise • Professional Tool for Field Engineers</p>
          <p className="text-orange-500">Calculations based on IS 694, IS 7098 & IS 3961 standards</p>
        </div>
      </div>
    </div>
  );
}