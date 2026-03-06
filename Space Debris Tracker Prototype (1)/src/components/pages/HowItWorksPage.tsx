import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Database, Telescope, Camera, Brain, AlertTriangle, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';

interface HowItWorksPageProps {
  onPageChange: (page: string) => void;
}

export function HowItWorksPage({ onPageChange }: HowItWorksPageProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'tle-data',
      title: 'TLE Data Collection',
      subtitle: 'Orbital Element Acquisition',
      description: 'Continuously gather Two-Line Element (TLE) data from authoritative sources including Space-Track.org, CelesTrak, and international space agencies.',
      icon: Database,
      details: [
        'Real-time TLE updates from global tracking networks',
        'Historical orbital data analysis and trend identification',
        'Cross-validation with multiple data sources',
        'Automated data quality assessment and filtering'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'telescope-tracking',
      title: 'Telescope Tracking',
      subtitle: 'Ground-Based Observation',
      description: 'Deploy advanced ground-based telescopes to track and observe space objects based on predicted orbital positions from TLE data.',
      icon: Telescope,
      details: [
        'Global network of robotic telescopes',
        'Automated target acquisition and tracking',
        'Weather-adaptive observation scheduling',
        'Sub-arcsecond astrometric precision'
      ],
      color: 'from-cyan-500 to-teal-500'
    },
    {
      id: 'image-capture',
      title: 'Image Capture',
      subtitle: 'High-Resolution Imaging',
      description: 'Capture detailed images of space objects using specialized cameras and sensors optimized for space debris detection.',
      icon: Camera,
      details: [
        'Multi-spectral imaging capabilities',
        'Adaptive exposure control for varying object brightness',
        'Time-synchronized image sequences',
        'Noise reduction and image enhancement'
      ],
      color: 'from-teal-500 to-green-500'
    },
    {
      id: 'ai-analysis',
      title: 'AI Analysis',
      subtitle: 'Machine Learning Classification',
      description: 'Process captured images using advanced AI algorithms to classify objects, determine their characteristics, and assess potential threats.',
      icon: Brain,
      details: [
        'Convolutional neural network classification',
        'Object size and rotation rate estimation',
        'Material composition analysis',
        'Threat level assessment and categorization'
      ],
      color: 'from-green-500 to-yellow-500'
    },
    {
      id: 'collision-alerts',
      title: 'Collision Alerts',
      subtitle: 'Predictive Warning System',
      description: 'Generate real-time collision predictions and alerts based on orbital analysis, providing critical information for collision avoidance.',
      icon: AlertTriangle,
      details: [
        'Monte Carlo collision probability calculations',
        'Multi-day conjunction forecasting',
        'Automated alert distribution to operators',
        'Maneuver recommendations for avoidance'
      ],
      color: 'from-yellow-500 to-red-500'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <Button
            variant="outline"
            onClick={() => onPageChange('home')}
            className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent font-heading">
              How It Works
            </h1>
            <p className="text-gray-400 mt-2 font-body">
              Step-by-step process of space debris tracking and collision prediction
            </p>
          </div>
        </motion.div>

        {/* Process Flow */}
        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/20 via-cyan-500/40 to-cyan-500/20 transform -translate-y-0.5" />
          
          {/* Steps */}
          <div className="grid lg:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                {/* Step Number and Connection */}
                <div className="flex items-center justify-center mb-6 lg:mb-8">
                  <motion.div
                    animate={{
                      scale: activeStep === index ? 1.1 : 1,
                      boxShadow: activeStep === index 
                        ? '0 0 30px rgba(34, 211, 238, 0.6)' 
                        : '0 0 10px rgba(34, 211, 238, 0.2)'
                    }}
                    transition={{ duration: 0.3 }}
                    className={`relative w-16 h-16 rounded-full border-2 flex items-center justify-center ${
                      activeStep >= index 
                        ? 'border-cyan-400 bg-cyan-400/20 text-cyan-400' 
                        : 'border-gray-600 bg-gray-800/50 text-gray-500'
                    } transition-all duration-500`}
                  >
                    <span className="text-xl font-bold">{index + 1}</span>
                    
                    {/* Progress Ring */}
                    {activeStep === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping"
                      />
                    )}
                  </motion.div>

                  {/* Arrow to next step */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute left-full top-1/2 transform -translate-y-1/2 ml-8">
                      <ChevronRight className={`w-6 h-6 ${
                        activeStep > index ? 'text-cyan-400' : 'text-gray-600'
                      } transition-colors duration-500`} />
                    </div>
                  )}
                </div>

                {/* Step Content */}
                <motion.div
                  animate={{
                    scale: activeStep === index ? 1.02 : 1,
                    borderColor: activeStep === index ? 'rgba(34, 211, 238, 0.4)' : 'rgba(34, 211, 238, 0.2)'
                  }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer p-6 rounded-xl border bg-gradient-to-br from-black/50 to-gray-900/50 backdrop-blur-sm hover:border-cyan-400/40 transition-all duration-300"
                  onClick={() => setActiveStep(index)}
                >
                  {/* Icon */}
                  <div className="relative mb-4">
                    <step.icon className={`w-10 h-10 ${
                      activeStep === index ? 'text-cyan-400' : 'text-gray-400'
                    } transition-colors duration-300`} />
                    {activeStep === index && (
                      <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg animate-pulse" />
                    )}
                  </div>

                  {/* Title */}
                  <h3 className={`text-lg font-semibold mb-2 ${
                    activeStep === index ? 'text-cyan-400' : 'text-white'
                  } transition-colors duration-300`}>
                    {step.title}
                  </h3>
                  
                  <p className="text-sm text-cyan-400/80 mb-3">{step.subtitle}</p>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Details (shown when active) */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: activeStep === index ? 'auto' : 0,
                      opacity: activeStep === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-cyan-400/20">
                      <h4 className="text-sm font-semibold text-cyan-400 mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {step.details.map((detail, detailIndex) => (
                          <motion.li
                            key={detailIndex}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: detailIndex * 0.1 }}
                            className="text-xs text-gray-400 flex items-start gap-2"
                          >
                            <div className="w-1 h-1 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                            {detail}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-cyan-400/10 border border-cyan-400/30">
            <div className="flex gap-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeStep 
                      ? 'bg-cyan-400 scale-125' 
                      : index < activeStep 
                        ? 'bg-cyan-400/60' 
                        : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-cyan-400">
              Step {activeStep + 1} of {steps.length}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}