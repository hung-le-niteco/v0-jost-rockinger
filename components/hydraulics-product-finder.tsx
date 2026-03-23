"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, Filter, Calculator } from 'lucide-react'

export default function HydraulicsProductFinder() {
  const [activeTab, setActiveTab] = useState<'finder' | 'calculator'>('finder')
  
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">
            Find Your Perfect Solution
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Use our advanced tools to identify the ideal hydraulic components for your application
          </p>
        </div>
        
        {/* Tab selector */}
        <div className="flex justify-center gap-4 mb-12">
          <Button
            size="lg"
            variant={activeTab === 'finder' ? 'default' : 'outline'}
            className={activeTab === 'finder' ? 'bg-nav-hydraulics text-slate-900' : ''}
            onClick={() => setActiveTab('finder')}
          >
            <Search className="mr-2 w-5 h-5" />
            Product Finder
          </Button>
          <Button
            size="lg"
            variant={activeTab === 'calculator' ? 'default' : 'outline'}
            className={activeTab === 'calculator' ? 'bg-nav-hydraulics text-slate-900' : ''}
            onClick={() => setActiveTab('calculator')}
          >
            <Calculator className="mr-2 w-5 h-5" />
            System Calculator
          </Button>
        </div>
        
        {/* Content */}
        <Card className="max-w-5xl mx-auto p-8 md:p-12 shadow-xl border-2">
          {activeTab === 'finder' && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <Search className="w-16 h-16 text-nav-hydraulics mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Hydraulic Product Finder</h3>
                <p className="text-gray-600">
                  Answer a few questions to find the perfect hydraulic components for your needs
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Application Type
                  </label>
                  <select className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none">
                    <option>Select application</option>
                    <option>Lifting Systems</option>
                    <option>Tilting Mechanisms</option>
                    <option>Steering Systems</option>
                    <option>Dump Bodies</option>
                    <option>Material Handling</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Vehicle/Equipment Type
                  </label>
                  <select className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none">
                    <option>Select type</option>
                    <option>Commercial Trucks</option>
                    <option>Trailers</option>
                    <option>Agricultural Equipment</option>
                    <option>Construction Machinery</option>
                    <option>Industrial Equipment</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Pressure Range (bar)
                  </label>
                  <select className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none">
                    <option>Select pressure range</option>
                    <option>Up to 150 bar</option>
                    <option>150 - 250 bar</option>
                    <option>250 - 350 bar</option>
                    <option>Over 350 bar</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Flow Rate (L/min)
                  </label>
                  <select className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none">
                    <option>Select flow rate</option>
                    <option>0 - 50 L/min</option>
                    <option>50 - 100 L/min</option>
                    <option>100 - 200 L/min</option>
                    <option>Over 200 L/min</option>
                  </select>
                </div>
              </div>
              
              <Button size="lg" className="w-full bg-nav-hydraulics hover:bg-nav-hydraulics/90 text-slate-900 font-bold py-6 text-lg">
                <Filter className="mr-2 w-5 h-5" />
                Find Matching Products
              </Button>
            </div>
          )}
          
          {activeTab === 'calculator' && (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <Calculator className="w-16 h-16 text-nav-hydraulics mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Hydraulic System Calculator</h3>
                <p className="text-gray-600">
                  Calculate cylinder dimensions, pressure requirements, and flow specifications
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Required Force (kN)
                  </label>
                  <input 
                    type="number" 
                    placeholder="Enter force"
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Stroke Length (mm)
                  </label>
                  <input 
                    type="number" 
                    placeholder="Enter stroke length"
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Operating Pressure (bar)
                  </label>
                  <input 
                    type="number" 
                    placeholder="Enter pressure"
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Cycle Time (seconds)
                  </label>
                  <input 
                    type="number" 
                    placeholder="Enter cycle time"
                    className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-nav-hydraulics focus:outline-none"
                  />
                </div>
              </div>
              
              <Button size="lg" className="w-full bg-nav-hydraulics hover:bg-nav-hydraulics/90 text-slate-900 font-bold py-6 text-lg">
                <Calculator className="mr-2 w-5 h-5" />
                Calculate Specifications
              </Button>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}
