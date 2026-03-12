'use client'

const team = [
  {
    name: 'John Lloyd Nibres',
    role: 'System Developer',
    image: '/team/nibres.png',
  },
  {
    name: 'Ailyn Dayao',
    role: 'UI/UX Designer',
    image: '/team/dayao.png',
  },
  {
    name: 'Adrian Hinayon',
    role: 'Hardware',
    image: '/team/hinayon.png',
  },
  {
    name: 'John Lyko Abrio',
    role: 'Hardware/design',
    image: '/team/abrio.png',
  },
]

export default function CapstoneTeam() {
  return (
<section id="creators" className="py-32 bg-[#f8fafb]">      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-semibold tracking-widest text-teal-600 uppercase border border-teal-200 bg-teal-50 px-4 py-2 rounded-full">
            Capstone Team
          </span>

          <h2
            className="text-5xl md:text-6xl font-black text-slate-900 mt-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            The Creators of eVital
          </h2>

          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Meet the team behind the development of the eVital Self-Service Health Check-Up Kiosk.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition duration-300"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Details */}
              <div className="p-6 text-center">
                <h3
                  className="text-lg font-bold text-slate-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {member.name}
                </h3>

                <p className="text-sm text-teal-600 mt-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}