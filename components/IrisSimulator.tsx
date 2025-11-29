import React, { useState, useEffect, useRef } from 'react';
import { IrisParams } from '../types';
import { Settings, Info } from 'lucide-react';

const IrisSimulator: React.FC = () => {
  const [params, setParams] = useState<IrisParams>({
    outerDiameter: 250, // Screen units
    apertureDiameter: 100,
    maxAperture: 200,
    minAperture: 20,
    leafCount: 12,
  });

  const [rotation, setRotation] = useState(0);

  // Auto-rotate effect when aperture changes to simulate mechanism
  useEffect(() => {
    // Simple linear map: 100% open = 0 deg, 0% open = 90 deg (approx)
    const openPercent = (params.apertureDiameter - params.minAperture) / (params.maxAperture - params.minAperture);
    setRotation((1 - openPercent) * 60); 
  }, [params.apertureDiameter, params.maxAperture, params.minAperture]);

  const handleChange = (key: keyof IrisParams, value: number) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  // SVG Calculation Helpers
  const center = params.outerDiameter / 2 + 50; // Padding
  const radius = params.outerDiameter / 2;
  
  // Generate Leaves
  const leaves = [];
  for (let i = 0; i < params.leafCount; i++) {
    const angleStep = 360 / params.leafCount;
    const currentAngle = i * angleStep;
    
    // Leaf Shape Logic (Simplified Arcs)
    // A leaf is essentially a circular segment pivoted at the outer ring
    // interacting to form the inner circle.
    
    // For visualization simplicity, we draw pie-slice-like paths that rotate
    // to simulate the closing iris.
    
    leaves.push(
      <g key={i} transform={`rotate(${currentAngle + rotation}, ${center}, ${center})`}>
        <path
          d={`
            M ${center + radius} ${center} 
            A ${radius} ${radius} 0 0 1 ${center + radius * Math.cos(2 * Math.PI / params.leafCount * 2.5)} ${center + radius * Math.sin(2 * Math.PI / params.leafCount * 2.5)}
            L ${center + (params.apertureDiameter/2)} ${center + 10}
            Z
          `}
          fill="#94a3b8"
          stroke="#475569"
          strokeWidth="2"
          opacity="0.9"
          className="transition-all duration-300"
        />
        {/* Pivot Point */}
        <circle cx={center + radius - 10} cy={center} r="3" fill="#fbbf24" />
      </g>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-800 rounded-xl overflow-hidden shadow-2xl border border-slate-700">
      <div className="p-4 bg-slate-900 border-b border-slate-700 flex justify-between items-center">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-safety-yellow" />
          Kinematic Simulator
        </h2>
        <div className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
          Est. Torque: {Math.round((params.leafCount * 1.5) + (200 / params.apertureDiameter) * 5)} Nm
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Visualizer Area */}
        <div className="flex-1 flex items-center justify-center bg-slate-800/50 relative p-8">
          <svg 
            width={params.outerDiameter + 100} 
            height={params.outerDiameter + 100} 
            viewBox={`0 0 ${params.outerDiameter + 100} ${params.outerDiameter + 100}`}
          >
            {/* Outer Ring Fixed */}
            <circle cx={center} cy={center} r={radius + 5} fill="none" stroke="#64748b" strokeWidth="4" />
            
            {/* Leaves */}
            {leaves}

            {/* Coil Representation (Inner Circle) */}
            <circle 
              cx={center} 
              cy={center} 
              r={params.apertureDiameter / 2} 
              fill="url(#coilGradient)" 
              opacity="0.8"
              stroke="#fbbf24"
              strokeDasharray="4 4"
            />
            <defs>
              <radialGradient id="coilGradient">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>
          </svg>
          
          <div className="absolute bottom-4 left-4 text-xs text-slate-400">
            <div>Mechanism: Standard Planar Iris</div>
            <div>Overlap: {Math.round((1 - (params.apertureDiameter/params.maxAperture)) * 100)}%</div>
          </div>
        </div>

        {/* Controls */}
        <div className="w-full md:w-80 bg-slate-900 p-6 border-l border-slate-700 flex flex-col gap-6 overflow-y-auto">
          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block flex justify-between">
              Aperture (Opening) <span className="text-safety-yellow">{params.apertureDiameter} mm</span>
            </label>
            <input
              type="range"
              min={params.minAperture}
              max={params.maxAperture}
              value={params.apertureDiameter}
              onChange={(e) => handleChange('apertureDiameter', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-safety-yellow"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block flex justify-between">
              Leaf Count <span className="text-safety-yellow">{params.leafCount}</span>
            </label>
            <input
              type="range"
              min="3"
              max="24"
              value={params.leafCount}
              onChange={(e) => handleChange('leafCount', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-safety-yellow"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-300 mb-2 block flex justify-between">
              Outer Diameter (Housing) <span className="text-slate-400">{params.outerDiameter} mm</span>
            </label>
            <input
              type="range"
              min="200"
              max="500"
              value={params.outerDiameter}
              onChange={(e) => handleChange('outerDiameter', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-safety-yellow"
            />
          </div>

          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-400" />
              Design Notes
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Increasing leaf count improves circularity of the folded edge but increases friction and mechanical complexity.
              For vinyl folding, a smoother edge (12+ leaves) is recommended to prevent tearing.
            </p>
          </div>

          <button className="w-full py-3 bg-safety-yellow text-slate-900 font-bold rounded hover:bg-yellow-400 transition-colors">
            Export Parameters
          </button>
        </div>
      </div>
    </div>
  );
};

export default IrisSimulator;
