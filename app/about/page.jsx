// app/about/page.tsx
import { 
  Building2, 
  GraduationCap, 
  Users, 
  Globe, 
  Leaf, 
  Waves, 
  Award, 
  Calendar,
  MapPin,
  Target,
  BookOpen,
  Clock,
  ChevronDown
} from "lucide-react";

export const metadata = {
  title: "About PSTU - Patuakhali Science and Technology University",
  description: "Bangladesh's premier coastal university for science, technology, agriculture, and disaster resilience.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative container mx-auto px-6 py-32 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Patuakhali Science and<br />
            <span className="text-emerald-400">Technology University</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto opacity-90 leading-relaxed">
            The only public university in coastal Bangladesh — pioneering science, technology, and sustainable development since 2000.
          </p>
          <button className="mt-10 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg px-10 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
            Explore Our Programs
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">PSTU at a Glance</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { icon: Building2, value: "9", label: "Faculties" },
              { icon: BookOpen, value: "59", label: "Departments" },
              { icon: GraduationCap, value: "3,538+", label: "Students" },
              { icon: Users, value: "254+", label: "Faculty" },
              { icon: Award, value: "801–850", label: "QS Asia Rank 2026" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-4 group-hover:bg-emerald-200 transition-colors">
                  <stat.icon className="w-10 h-10 text-emerald-700" />
                </div>
                <div className="text-4xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            {[
              { year: "1972", event: "Founded as Patuakhali Science Institute" },
              { year: "1979", event: "Became Patuakhali Agricultural College (affiliated with BAU)" },
              { year: "2000", event: "Upgraded to full university by Prime Minister Sheikh Hasina" },
              { year: "2001", event: "Official establishment as PSTU through parliamentary act" },
              { year: "2025", event: "Leading coastal research hub with global partnerships" },
            ].map((item, index) => (
              <div key={index} className="flex items-center mb-12 last:mb-0">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-bold text-emerald-600">{item.year}</span>
                </div>
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-600 rounded-full mx-6 flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div className="bg-white rounded-xl shadow-md p-6 flex-1 hover:shadow-xl transition-shadow">
                  <p className="text-lg font-medium text-gray-800">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 max-w-6xl">
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-10 hover:shadow-2xl transition-shadow">
            <Target className="w-14 h-14 text-emerald-600 mb-6" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              To deliver world-class education, research, and innovation in science and technology, 
              producing skilled graduates who address climate change, food security, and sustainable development 
              in coastal and rural communities.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-10 hover:shadow-2xl transition-shadow">
            <Globe className="w-14 h-14 text-blue-600 mb-6" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              To become a globally recognized center of excellence in science, technology, and coastal resilience, 
              shaping innovators who lead sustainable progress in Bangladesh and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Campus & Leadership */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Campus & Leadership</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-600 to-blue-700 text-white p-8">
                <MapPin className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold">Main Campus</h3>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-gray-700">
                  Located in Dumki, Patuakhali — a serene 110-acre campus surrounded by rivers and greenery.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• 37-acre agricultural research farm</li>
                  <li>• Modern labs, library & digital classrooms</li>
                  <li>• Residential halls for 1,500+ students</li>
                  <li>• Sports complex & cultural center</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-8">
                <Users className="w-12 h-12 mb-4" />
                <h3 className="text-2xl font-bold">Current Leadership</h3>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    VC
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Prof. Dr. Kazi Rafiqul Islam</h4>
                    <p className="text-emerald-600 font-medium">Vice-Chancellor</p>
                  </div>
                </div>
                <details className="bg-gray-50 rounded-xl p-4">
                  <summary className="cursor-pointer font-semibold text-indigo-700 flex items-center justify-between">
                    Notable Achievements
                    <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-3 text-sm text-gray-600 space-y-1">
                    <li>• Expanded postgraduate research programs</li>
                    <li>• International collaborations with Japan, India, and SAARC</li>
                    <li>• Launched Faculty of Emerging Sciences</li>
                  </ul>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-emerald-600 to-blue-800 text-white py-24">
        <div className="container mx-auto text-center px-6">
          <h2 className="text-5xl font-bold mb-6">Be Part of Our Future</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Join a university where science meets purpose — shaping resilient leaders for a changing world.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-white text-emerald-700 hover:bg-gray-100 font-bold text-lg px-12 py-5 rounded-full transition-all transform hover:scale-105 shadow-xl">
              Apply for Admission 2025–26
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-emerald-700 font-bold text-lg px-12 py-5 rounded-full transition-all">
              Download Prospectus
            </button>
          </div>
          <p className="mt-10 text-sm opacity-75">Information updated: December 2025</p>
        </div>
      </section>
    </>
  );
}