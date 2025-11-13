"use client";

import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">Sarah Johnson</h1>
              <p className="text-sm text-gray-600">Educator & Mentor</p>
            </div>
            <div className="hidden md:flex space-x-8">
              {["about", "experience", "teaching", "achievements", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`capitalize px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeSection === section
                      ? "text-primary bg-blue-50"
                      : "text-gray-700 hover:text-primary hover:bg-blue-50"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <div className="w-32 h-32 rounded-full bg-white mx-auto flex items-center justify-center text-6xl">
              👩‍🏫
            </div>
          </div>
          <h2 className="text-5xl font-bold mb-4">Sarah Johnson</h2>
          <p className="text-xl mb-2">High School Mathematics Teacher</p>
          <p className="text-lg opacity-90">M.Ed. in Mathematics Education | 12 Years Experience</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* About Section */}
        {activeSection === "about" && (
          <div className="bg-white rounded-lg shadow-lg p-8 animate-fadeIn">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">About Me</h3>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-4">
                Passionate mathematics educator with over 12 years of experience inspiring students to discover
                the beauty and practicality of mathematics. I believe every student can succeed in math with
                the right guidance, encouragement, and teaching approach.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                My teaching philosophy centers on making abstract concepts tangible through real-world applications,
                interactive learning experiences, and fostering a growth mindset in every student.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="text-4xl mb-2">🎓</div>
                  <h4 className="font-bold text-lg mb-2">Education</h4>
                  <p className="text-gray-700">M.Ed. Mathematics Education<br />B.S. Mathematics</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="text-4xl mb-2">📚</div>
                  <h4 className="font-bold text-lg mb-2">Specialization</h4>
                  <p className="text-gray-700">Algebra, Calculus,<br />Statistics, STEM</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="text-4xl mb-2">⭐</div>
                  <h4 className="font-bold text-lg mb-2">Experience</h4>
                  <p className="text-gray-700">12+ Years<br />High School Level</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Experience Section */}
        {activeSection === "experience" && (
          <div className="bg-white rounded-lg shadow-lg p-8 animate-fadeIn">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Professional Experience</h3>
            <div className="space-y-8">
              <div className="border-l-4 border-primary pl-6">
                <h4 className="text-xl font-bold text-gray-900">Senior Mathematics Teacher</h4>
                <p className="text-gray-600 mb-2">Lincoln High School | 2018 - Present</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Teaching AP Calculus, Algebra II, and Statistics to grades 10-12</li>
                  <li>Department Chair for Mathematics (2020-Present)</li>
                  <li>Developed innovative curriculum incorporating technology and real-world applications</li>
                  <li>Mentor to 3 new mathematics teachers</li>
                </ul>
              </div>

              <div className="border-l-4 border-secondary pl-6">
                <h4 className="text-xl font-bold text-gray-900">Mathematics Teacher</h4>
                <p className="text-gray-600 mb-2">Riverside High School | 2012 - 2018</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Taught Algebra I, Geometry, and Pre-Calculus</li>
                  <li>Founded after-school Math Club with 40+ active members</li>
                  <li>Coordinated school-wide Math Olympiad participation</li>
                  <li>Increased student AP exam pass rate by 35%</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Teaching Philosophy Section */}
        {activeSection === "teaching" && (
          <div className="bg-white rounded-lg shadow-lg p-8 animate-fadeIn">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Teaching Philosophy & Methods</h3>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-3">Core Principles</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-primary mr-3">✓</span>
                    <span><strong>Growth Mindset:</strong> Every student can learn and improve with effort and proper support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3">✓</span>
                    <span><strong>Active Learning:</strong> Students learn best by doing, not just listening</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3">✓</span>
                    <span><strong>Real-World Connections:</strong> Mathematics is everywhere; students need to see its relevance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3">✓</span>
                    <span><strong>Differentiated Instruction:</strong> Every student learns differently and deserves personalized support</span>
                  </li>
                </ul>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-gray-200 p-6 rounded-lg">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Instructional Strategies</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Problem-Based Learning</li>
                    <li>Collaborative Group Work</li>
                    <li>Flipped Classroom Model</li>
                    <li>Technology Integration</li>
                    <li>Visual & Kinesthetic Activities</li>
                  </ul>
                </div>
                <div className="border border-gray-200 p-6 rounded-lg">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Assessment Methods</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Formative Assessments</li>
                    <li>Project-Based Evaluations</li>
                    <li>Peer Assessment</li>
                    <li>Standards-Based Grading</li>
                    <li>Student Self-Reflection</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Achievements Section */}
        {activeSection === "achievements" && (
          <div className="bg-white rounded-lg shadow-lg p-8 animate-fadeIn">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Achievements & Recognition</h3>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400">
                  <div className="text-3xl mb-2">🏆</div>
                  <h4 className="font-bold text-lg mb-2">Teacher of the Year</h4>
                  <p className="text-gray-700">Lincoln High School, 2022</p>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400">
                  <div className="text-3xl mb-2">🎖️</div>
                  <h4 className="font-bold text-lg mb-2">Excellence in STEM Education Award</h4>
                  <p className="text-gray-700">State Education Board, 2020</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
                  <div className="text-3xl mb-2">📈</div>
                  <h4 className="font-bold text-lg mb-2">Student Achievement</h4>
                  <p className="text-gray-700">92% AP Exam Pass Rate (2023)</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
                  <div className="text-3xl mb-2">👥</div>
                  <h4 className="font-bold text-lg mb-2">Math Olympiad Success</h4>
                  <p className="text-gray-700">5 State Champions Coached</p>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Professional Development</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-primary mr-3">•</span>
                    <span>National Board Certified Teacher (NBCT) - Mathematics</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3">•</span>
                    <span>Google Certified Educator Level 2</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3">•</span>
                    <span>AP Calculus Reader & Workshop Consultant</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-3">•</span>
                    <span>Published article: "Engaging Gen Z in Mathematics" - Mathematics Teacher Journal</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Contact Section */}
        {activeSection === "contact" && (
          <div className="bg-white rounded-lg shadow-lg p-8 animate-fadeIn">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-gray-700 mb-6">
                  I'm always happy to connect with fellow educators, parents, and students.
                  Feel free to reach out for collaboration, mentorship, or questions about mathematics education.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">📧</div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-gray-600">sarah.johnson@lincolnhs.edu</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="text-2xl mr-4">🏫</div>
                    <div>
                      <p className="font-semibold">School</p>
                      <p className="text-gray-600">Lincoln High School, Room 204</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="text-2xl mr-4">⏰</div>
                    <div>
                      <p className="font-semibold">Office Hours</p>
                      <p className="text-gray-600">Mon-Fri: 3:00 PM - 4:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="text-2xl mr-4">🔗</div>
                    <div>
                      <p className="font-semibold">Connect</p>
                      <p className="text-gray-600">LinkedIn | Twitter @MathWithSarah</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Quick Contact Form</h4>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-secondary transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Sarah Johnson. Inspiring minds, one equation at a time.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
