import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Brain, Radar, AlertTriangle, Database, Satellite, Target } from 'lucide-react';
import { Button } from '../ui/button';

interface FeaturesPageProps {
  onPageChange: (page: string) => void;
}

export function FeaturesPage({ onPageChange }: FeaturesPageProps) {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const features = [
    {
      id: 'ai-classification',
      icon: Brain,
      title: 'AI Classification',
      subtitle: 'Machine Learning Intelligence',
      description: 'Advanced neural networks trained on thousands of space object images to distinguish between active satellites and space debris.',
      details: [
        'Deep learning models with 99.7% accuracy',
        'Real-time image processing and analysis',
        'Continuous learning from new observations',
        'Classification of object size, material, and trajectory'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'real-time-tracking',
      icon: Radar,
      title: 'Real-time Tracking',
      subtitle: 'Orbital Surveillance System',
      description: 'Continuous monitoring of space objects using a global network of ground-based telescopes and radar systems.',
      details: [
        'Global telescope network integration',
        'Sub-meter positional accuracy',
        '24/7 continuous monitoring coverage',
        'Automatic orbit determination and prediction'
      ],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      id: 'collision-prediction',
      icon: AlertTriangle,
      title: 'Collision Prediction',
      subtitle: 'Predictive Analytics Engine',
      description: 'Sophisticated algorithms that calculate collision probabilities and provide early warning systems for space missions.',
      details: [
        'Monte Carlo simulation models',
        'Multi-day collision probability forecasts',
        'Automated alert system for high-risk events',
        'Conjunction assessment and avoidance recommendations'
      ],
      color: 'from-red-500 to-orange-500'
    },
    {
      id: 'data-integration',
      icon: Database,
      title: 'Data Integration',
      subtitle: 'Unified Information Hub',
      description: 'Seamlessly integrates data from multiple sources including TLE catalogs, telescope observations, and space agencies.',
      details: [
        'TLE data from Space-Track.org and CelesTrak',
        'ESA Space Debris Office integration',
        'NASA Orbital Debris Program coordination',
        'Real-time data fusion and validation'
      ],
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 'mission-planning',
      icon: Target,
      title: 'Mission Planning',
      subtitle: 'Strategic Orbital Operations',
      description: 'Comprehensive tools for planning safe satellite deployments and orbital maneuvers in debris-rich environments.',
      details: [
        'Launch window optimization',
        'Debris avoidance trajectory planning',
        'End-of-life disposal recommendations',
        'Risk assessment for satellite operators'
      ],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      id: 'global-monitoring',
      icon: Satellite,
      title: 'Global Monitoring',
      subtitle: 'Worldwide Coverage Network',
      description: 'Coordinated international effort providing comprehensive coverage of near-Earth space environments.',
      details: [
        'Multi-national telescope partnerships',
        'Space-based sensor integration',
        'Standardized data formats and protocols',
        'International space situational awareness'
      ],
      color: 'from-yellow-500 to-red-500'
    }
  ];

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
              Advanced Features
            </h1>
            <p className="text-gray-400 mt-2 font-body">
              Cutting-edge technology for space debris monitoring and collision prevention
            </p>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => setSelectedFeature(feature.id)}
            >
              <div className="relative p-8 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-black/50 to-gray-900/50 backdrop-blur-sm hover:border-cyan-400/40 transition-all duration-300 overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className="relative mb-6">
                  <feature.icon className="w-12 h-12 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-cyan-400/80 mb-3">{feature.subtitle}</p>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_30px_rgba(34,211,238,0.2)]" />
                
                {/* Click Indicator */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Detail Modal */}
        <AnimatePresence>
          {selectedFeature && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedFeature(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-2xl w-full mx-4 p-8 bg-gradient-to-br from-gray-900 to-black border border-cyan-400/30 rounded-2xl shadow-[0_0_50px_rgba(34,211,238,0.3)]"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const feature = features.find(f => f.id === selectedFeature);
                  if (!feature) return null;
                  
                  return (
                    <>
                      <div className="flex items-start gap-6 mb-6">
                        <div className="relative">
                          <feature.icon className="w-16 h-16 text-cyan-400" />
                          <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl animate-pulse" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-white mb-2">{feature.title}</h2>
                          <p className="text-cyan-400">{feature.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                        {feature.description}
                      </p>

                      <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-white mb-4">Key Capabilities:</h3>
                        {feature.details.map((detail, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center gap-3 text-gray-300"
                          >
                            <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0" />
                            {detail}
                          </motion.div>
                        ))}
                      </div>

                      <Button
                        onClick={() => setSelectedFeature(null)}
                        className="absolute top-4 right-4 px-3 py-1 text-sm bg-transparent hover:bg-cyan-400/10 border border-cyan-400/30"
                      >
                        ×
                      </Button>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}