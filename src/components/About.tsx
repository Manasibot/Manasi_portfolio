import React, { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Smartphone, Rocket, CreditCard, Zap, Flame, Link, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    const aboutSection = document.getElementById('about');
    if (aboutSection) observer.observe(aboutSection);
    return () => observer.disconnect();
  }, []);

  const expertise = [
    {
      step: '01',
      title: 'Cross-Platform Mobile Development',
      description: 'React Native & Expo apps for Android and iOS with native performance.',
      icon: Smartphone,
      tags: ['React Native', 'Expo', 'Android', 'iOS'],
    },
    {
      step: '02',
      title: 'App Deployment',
      description: 'End-to-end release management including signing, testing, and store submission.',
      icon: Rocket,
      tags: ['Google Play', 'App Store', 'TestFlight'],
    },
    {
      step: '03',
      title: 'Payment Integration',
      description: 'Secure and reliable payment gateways for commerce applications.',
      icon: CreditCard,
      tags: ['Razorpay', 'CCAvenue', 'Cashfree'],
    },
    {
      step: '04',
      title: 'Real-Time Applications',
      description: 'Live updates and synchronization between users and backend services.',
      icon: Zap,
      tags: ['Socket.IO', 'Live Updates', 'Tracking'],
    },
    {
      step: '05',
      title: 'App Monitoring & Analytics',
      description: 'Track user behavior, crashes, and engagement to improve reliability.',
      icon: Flame,
      tags: ['Firebase', 'Crashlytics', 'Analytics'],
    },
    {
      step: '06',
      title: 'API & Backend Integration',
      description: 'Connect mobile apps with REST APIs, Node.js, and databases.',
      icon: Link,
      tags: ['REST APIs', 'Node.js', 'MongoDB'],
    },
  ];

  return (
    <section
      id="about"
      className={`py-20 ${isDark ? 'bg-slate-900' : 'bg-white'}`}
    >
      <div className="container mx-auto px-4">
        <div className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* <h2 className={`text-2xl font-light tracking-widest uppercase ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            Development Journey
          </h2> */}
          <h1 className={`text-4xl md:text-5xl font-bold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            My Expertise
          </h1>
          <div className={`w-20 h-1 mx-auto mt-4 ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}></div>
        </div>

        {/* Timeline Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {expertise.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group flex gap-5 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <div className={`w-px h-full mx-auto mt-2 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}></div>
                </div>
                <div className="pb-10">
                  {/* <span className={`text-xs font-mono ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    Step {item.step}
                  </span> */}
                  <h3 className={`text-lg font-semibold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm mt-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {item.tags.map((tag) => (
                      <span key={tag} className={`text-xs px-2.5 py-1 rounded ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;