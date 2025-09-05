import React from 'react'

const Skills = () => {
  const skills = [
    {
      name: 'React.js',
      level: 'Advanced',
      icon: '⚛️',
      description: 'Building modern, interactive user interfaces'
    },
    {
      name: 'JavaScript',
      level: 'Advanced',
      icon: '🟨',
      description: 'ES6+, DOM manipulation, async programming'
    },
    {
      name: 'Python',
      level: 'Intermediate',
      icon: '🐍',
      description: 'Data analysis, machine learning, backend development'
    },
    {
      name: 'HTML5 & CSS',
      level: 'Advanced',
      icon: '🎨',
      description: 'Semantic markup, responsive design, animations'
    },
    {
      name: 'Bootstrap',
      level: 'Intermediate',
      icon: '🅱️',
      description: 'Rapid prototyping and responsive layouts'
    },
    {
      name: 'Data Science',
      level: 'Intermediate',
      icon: '📊',
      description: 'Data analysis, visualization, statistical modeling'
    },
    {
      name: 'Machine Learning',
      level: 'Beginner',
      icon: '🤖',
      description: 'Predictive modeling, data preprocessing'
    },
    {
      name: 'Java',
      level: 'Intermediate',
      icon: '☕',
      description: 'Object-oriented programming, algorithms'
    },
    {
      name: 'C++',
      level: 'Beginner',
      icon: '⚡',
      description: 'System programming, data structures'
    }
  ]

  const certifications = [
    'UI/UX Design in Figma - Udemy (2025)',
    'Best Member in Technical Team - HackerRank (2025)',
    'Internet of Things Training - IEEE AlexCSC (2024)',
    'Web Development - MAIM Digital Solutions (2025)',
    'React Front-End Development - SkillsDynamix (Ongoing)'
  ]

  const getLevelColor = (level) => {
    switch (level) {
      case 'Advanced':
        return 'from-green-500 to-emerald-600'
      case 'Intermediate':
        return 'from-blue-500 to-indigo-600'
      case 'Beginner':
        return 'from-yellow-500 to-orange-600'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and certifications in web development, 
            data science, and software engineering.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skills.map((skill, index) => (
            <div key={index} className="card group hover:scale-105 transition-transform duration-300">
              <div className="flex items-start space-x-4">
                <div className="text-3xl">{skill.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{skill.name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium text-white rounded-full bg-gradient-to-r ${getLevelColor(skill.level)}`}>
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{skill.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Training */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Certifications & Training
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Education</h3>
            <div className="space-y-2">
              <h4 className="text-xl font-semibold">Bachelor's Degree in Data Science</h4>
              <p className="text-blue-100">Alexandria University, Egypt</p>
              <p className="text-blue-100">Expected Graduation: 2026</p>
              <p className="text-sm text-blue-100 mt-4">
                Relevant coursework in data science, software engineering, and web development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
