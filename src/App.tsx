import { cvData } from './cvData';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Languages, User } from 'lucide-react';

export default function App() {
  const { personalDetails, workExperience, education, additionalQualifications, languages } = cvData;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden print:shadow-none print:border-none">
        {/* Header */}
        <header className="bg-slate-900 text-white p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">{personalDetails.name}</h1>
          <p className="text-slate-400 text-lg">Professional Profile</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
            <div className="flex items-center gap-2"><Mail size={16} /> {personalDetails.email}</div>
            <div className="flex items-center gap-2"><Phone size={16} /> {personalDetails.contact}</div>
            <div className="flex items-center gap-2"><MapPin size={16} /> {personalDetails.address}</div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 md:p-12 grid md:grid-cols-3 gap-12">
          
          {/* Main Column */}
          <div className="md:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-semibold flex items-center gap-3 mb-6 text-slate-800">
                <Briefcase className="text-slate-500" /> Work Experience
              </h2>
              <div className="space-y-6">
                {workExperience.map((job, index) => (
                  <div key={index} className="border-l-2 border-slate-200 pl-4">
                    <h3 className="font-semibold text-lg">{job.role}</h3>
                    <p className="text-slate-600">{job.company}</p>
                    <p className="text-sm text-slate-500 mt-1">{job.duration}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold flex items-center gap-3 mb-6 text-slate-800">
                <GraduationCap className="text-slate-500" /> Education
              </h2>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="bg-slate-50 p-4 rounded-lg">
                    <h3 className="font-semibold">{edu.exam}</h3>
                    <p className="text-sm text-slate-600">{edu.board} | {edu.year}</p>
                    <p className="text-sm font-medium text-slate-800 mt-1">Marks: {edu.marks}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Column */}
          <aside className="space-y-10">
            <section>
              <h2 className="text-xl font-semibold flex items-center gap-2 mb-4 text-slate-800">
                <User size={20} className="text-slate-500" /> Personal Details
              </h2>
              <dl className="text-sm space-y-2 text-slate-600">
                <div className="flex justify-between"><span>DOB:</span> <span className="font-medium text-slate-900">{personalDetails.dob}</span></div>
                <div className="flex justify-between"><span>Gender:</span> <span className="font-medium text-slate-900">{personalDetails.gender}</span></div>
                <div className="flex justify-between"><span>Marital Status:</span> <span className="font-medium text-slate-900">{personalDetails.maritalStatus}</span></div>
                <div className="flex justify-between"><span>Nationality:</span> <span className="font-medium text-slate-900">{personalDetails.nationality}</span></div>
              </dl>
            </section>

            <section>
              <h2 className="text-xl font-semibold flex items-center gap-2 mb-4 text-slate-800">
                <Award size={20} className="text-slate-500" /> Additional Quals
              </h2>
              <ul className="text-sm space-y-2 text-slate-600 list-disc list-inside">
                {additionalQualifications.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold flex items-center gap-2 mb-4 text-slate-800">
                <Languages size={20} className="text-slate-500" /> Languages
              </h2>
              <p className="text-sm text-slate-700 font-medium">{languages}</p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
