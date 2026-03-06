import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Globe, Satellite, Database, FileText, Users, Award } from 'lucide-react';
import { Button } from '../ui/button';

interface ResearchPageProps {
  onPageChange: (page: string) => void;
}

export function ResearchPage({ onPageChange }: ResearchPageProps) {
  const researchSources = [
    {
      category: 'Space Agencies',
      sources: [
        {
          name: 'NASA Orbital Debris Program Office',
          description: 'Leading research on space debris mitigation and orbital environment protection.',
          url: 'https://orbitaldebris.jsc.nasa.gov/',
          icon: Satellite,
          highlights: ['LEGEND Study', 'Debris Assessment Software', 'Conjunction Assessment']
        },
        {
          name: 'ESA Space Debris Office',
          description: 'European Space Agency initiatives for space debris monitoring and mitigation.',
          url: 'https://www.esa.int/Space_Safety/Space_Debris',
          icon: Globe,
          highlights: ['Clean Space Initiative', 'ESOC Monitoring', 'Collision Avoidance']
        },
        {
          name: 'UNOOSA Space Debris Mitigation Guidelines',
          description: 'United Nations guidelines for sustainable space activities and debris mitigation.',
          url: 'https://www.unoosa.org/oosa/en/ourwork/topics/space-debris/index.html',
          icon: Users,
          highlights: ['International Guidelines', 'Best Practices', 'Policy Framework']
        }
      ]
    },
    {
      category: 'Data Sources',
      sources: [
        {
          name: 'Space-Track.org',
          description: 'Authoritative source for space surveillance data from the 18th Space Control Squadron.',
          url: 'https://www.space-track.org/',
          icon: Database,
          highlights: ['TLE Data', 'Satellite Catalog', 'Conjunction Messages']
        },
        {
          name: 'CelesTrak',
          description: 'Analytical and educational website providing orbital data and space situational awareness.',
          url: 'https://celestrak.com/',
          icon: FileText,
          highlights: ['Orbital Elements', 'Analysis Tools', 'Educational Resources']
        },
        {
          name: 'ESA DISCOS Database',
          description: 'Database and Information System Characterising Objects in Space.',
          url: 'https://discos.esa.int/',
          icon: Award,
          highlights: ['Object Characterization', 'Fragmentation Events', 'Statistical Analysis']
        }
      ]
    },
    {
      category: 'Research Publications',
      sources: [
        {
          name: 'Journal of Space Safety Engineering',
          description: 'Peer-reviewed research on space debris, collision avoidance, and orbital safety.',
          url: 'https://www.sciencedirect.com/journal/journal-of-space-safety-engineering',
          icon: FileText,
          highlights: ['Collision Modeling', 'Debris Environment', 'Mitigation Strategies']
        },
        {
          name: 'Acta Astronautica',
          description: 'International journal covering astronautics and space debris research.',
          url: 'https://www.sciencedirect.com/journal/acta-astronautica',
          icon: FileText,
          highlights: ['Orbital Mechanics', 'Space Surveillance', 'Mission Design']
        },
        {
          name: 'Space Debris Research',
          description: 'Specialized research initiatives focusing on debris tracking and characterization.',
          url: '#',
          icon: FileText,
          highlights: ['AI Classification', 'Optical Tracking', 'Threat Assessment']
        }
      ]
    }
  ];

  const statistics = [
    { label: 'Tracked Objects', value: '34,000+', description: 'Objects larger than 10 cm' },
    { label: 'Total Debris', value: '130M+', description: 'Objects larger than 1 mm' },
    { label: 'Annual Growth', value: '3-5%', description: 'Increase in tracked objects' },
    { label: 'Active Satellites', value: '6,000+', description: 'Operational spacecraft' }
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
              Research & Data
            </h1>
            <p className="text-gray-400 mt-2 font-body">
              Scientific foundations and authoritative sources for space debris research
            </p>
          </div>
        </motion.div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="text-center p-6 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/5 to-purple-600/5 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-300"
            >
              <div className="text-3xl lg:text-4xl font-bold text-cyan-400 mb-2">
                {stat.value}
              </div>
              <div className="text-white font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-gray-400">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Research Sources */}
        <div className="space-y-12">
          {researchSources.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + categoryIndex * 0.2 }}
            >
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-600 rounded-full" />
                {category.category}
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.sources.map((source, sourceIndex) => (
                  <motion.div
                    key={source.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + categoryIndex * 0.2 + sourceIndex * 0.1 }}
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.2 }
                    }}
                    className="group cursor-pointer"
                  >
                    <div className="relative h-full p-6 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-black/50 to-gray-900/50 backdrop-blur-sm hover:border-cyan-400/40 transition-all duration-300 overflow-hidden">
                      {/* Background Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Icon */}
                      <div className="relative mb-4">
                        <source.icon className="w-10 h-10 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      {/* Content */}
                      <div className="relative">
                        <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2">
                          {source.name}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </h3>
                        
                        <p className="text-gray-400 text-sm leading-relaxed mb-4 group-hover:text-gray-300 transition-colors duration-300">
                          {source.description}
                        </p>

                        {/* Highlights */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-cyan-400">Key Areas:</h4>
                          <div className="flex flex-wrap gap-1">
                            {source.highlights.map((highlight, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 text-xs rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                              >
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Hover Glow Effect */}
                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_30px_rgba(34,211,238,0.1)]" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center p-8 rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-purple-600/10"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Contributing to Space Sustainability
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our Space Debris Tracker builds upon decades of research and international collaboration. 
            By combining authoritative data sources with advanced AI technology, we contribute to 
            making space safer for future generations.
          </p>
          <div className="flex justify-center">
            <Button
              onClick={() => onPageChange('contact')}
              variant="outline"
              className="px-8 py-3 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400 rounded-lg transition-all duration-300"
            >
              <span className="font-heading">Get Involved</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}