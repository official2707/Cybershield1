'use client';

import Layout from '../../components/Layout';
import GlitchText from '../../components/GlitchText';

export default function AboutPage() {
  const techStack = [
    {
      category: 'Backend',
      technologies: [
        { name: 'Python', icon: 'ri-code-s-slash-line', description: 'Core backend development' },
        { name: 'Flask', icon: 'ri-flask-line', description: 'Web framework and API' },
        { name: 'Machine Learning', icon: 'ri-brain-line', description: 'AI-powered threat detection' },
        { name: 'TensorFlow', icon: 'ri-robot-line', description: 'Deep learning models' },
      ]
    },
    {
      category: 'Frontend',
      technologies: [
        { name: 'React.js', icon: 'ri-reactjs-line', description: 'User interface framework' },
        { name: 'Next.js', icon: 'ri-code-box-line', description: 'Full-stack React framework' },
        { name: 'Tailwind CSS', icon: 'ri-css3-line', description: 'Responsive styling' },
        { name: 'TypeScript', icon: 'ri-code-line', description: 'Type-safe development' },
      ]
    },
    {
      category: 'Security',
      technologies: [
        { name: 'Packet Analysis', icon: 'ri-search-eye-line', description: 'Deep packet inspection' },
        { name: 'Neural Networks', icon: 'ri-mind-map', description: 'Pattern recognition' },
        { name: 'Real-time Monitoring', icon: 'ri-eye-line', description: 'Live threat detection' },
        { name: 'Behavioral Analysis', icon: 'ri-pulse-line', description: 'Anomaly detection' },
      ]
    }
  ];

  const features = [
    {
      title: 'Advanced DDoS Detection',
      description: 'Machine learning algorithms analyze network traffic patterns to identify and mitigate DDoS attacks in real-time.',
      icon: 'ri-shield-flash-line'
    },
    {
      title: 'Packet Analysis Engine',
      description: 'Deep packet inspection capabilities to examine network traffic and identify malicious patterns.',
      icon: 'ri-search-2-line'
    },
    {
      title: 'File Corruption Scanner',
      description: 'Advanced file integrity analysis to detect corrupted files and system vulnerabilities.',
      icon: 'ri-file-search-line'
    },
    {
      title: 'Antivirus Integration',
      description: 'Comprehensive malware detection and removal system with real-time protection.',
      icon: 'ri-virus-line'
    },
    {
      title: 'Real-time Monitoring',
      description: 'Continuous system monitoring with instant alerts and automated threat response.',
      icon: 'ri-eye-line'
    },
    {
      title: 'AI-Powered Analysis',
      description: 'Neural network models trained on massive datasets for accurate threat identification.',
      icon: 'ri-brain-line'
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        {/* Hero Section */}
        <div className="relative px-6 py-20">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500" style={{ fontFamily: 'Orbitron, monospace' }}>
              <GlitchText text="CYBERSHIELD SYSTEM" />
            </h1>
            <p className="text-xl text-cyan-300 max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'VT323, monospace' }}>
              A cutting-edge cybersecurity platform that combines artificial intelligence, machine learning, 
              and advanced network analysis to provide comprehensive protection against DDoS attacks and malware threats.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-cyan-400 mb-6 text-center" style={{ fontFamily: 'Orbitron, monospace' }}>
              PROJECT MISSION
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <i className="ri-shield-check-line text-4xl text-green-400 mb-4 w-12 h-12 flex items-center justify-center mx-auto"></i>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">PROTECT</h3>
                <p className="text-cyan-300">Safeguard digital infrastructure from sophisticated cyber threats</p>
              </div>
              <div className="text-center">
                <i className="ri-eye-line text-4xl text-yellow-400 mb-4 w-12 h-12 flex items-center justify-center mx-auto"></i>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">DETECT</h3>
                <p className="text-cyan-300">Identify malicious patterns using advanced AI algorithms</p>
              </div>
              <div className="text-center">
                <i className="ri-sword-line text-4xl text-red-400 mb-4 w-12 h-12 flex items-center justify-center mx-auto"></i>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">RESPOND</h3>
                <p className="text-cyan-300">Automatically neutralize threats in real-time</p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-cyan-400 mb-8 text-center" style={{ fontFamily: 'Orbitron, monospace' }}>
              CORE FEATURES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-black/90 border border-cyan-400/50 rounded-lg p-6 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20">
                  <div className="flex items-center space-x-4 mb-4">
                    <i className={`${feature.icon} text-2xl text-cyan-400 w-8 h-8 flex items-center justify-center`}></i>
                    <h3 className="text-lg font-bold text-cyan-400">{feature.title}</h3>
                  </div>
                  <p className="text-cyan-300 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-cyan-400 mb-8 text-center" style={{ fontFamily: 'Orbitron, monospace' }}>
              TECHNOLOGY STACK
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {techStack.map((stack, index) => (
                <div key={index} className="bg-black/90 border border-cyan-400/50 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-pink-500 mb-4 text-center">{stack.category}</h3>
                  <div className="space-y-4">
                    {stack.technologies.map((tech, techIndex) => (
                      <div key={techIndex} className="flex items-center space-x-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors">
                        <i className={`${tech.icon} text-xl text-cyan-400 w-6 h-6 flex items-center justify-center`}></i>
                        <div className="flex-1">
                          <div className="text-cyan-400 font-bold">{tech.name}</div>
                          <div className="text-cyan-300 text-sm">{tech.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-black/90 border border-cyan-400/50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-cyan-400 mb-8 text-center" style={{ fontFamily: 'Orbitron, monospace' }}>
              SYSTEM STATISTICS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-gray-900/50 rounded-lg">
                <div className="text-3xl font-bold text-green-400 mb-2">99.7%</div>
                <div className="text-cyan-300">Detection Accuracy</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-lg">
                <div className="text-3xl font-bold text-cyan-400 mb-2">2.3M+</div>
                <div className="text-cyan-300">Threats Blocked</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-lg">
                <div className="text-3xl font-bold text-pink-500 mb-2">&lt; 50ms</div>
                <div className="text-cyan-300">Response Time</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-lg">
                <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
                <div className="text-cyan-300">Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}