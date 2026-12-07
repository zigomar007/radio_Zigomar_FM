import { ArrowLeft, Mail, Mic2, Music2, Radio } from 'lucide-react';

const team = [
  {
    name: 'Dali',
    role: 'Animateur — La Matinale',
    roleAr: 'مقدم الصباحية',
    bio: "Voix de la Matinale depuis la création de la station. Dali concocte chaque matin un mélange d'actualités, de musique des années 80 et de bonne humeur.",
    email: 'dali007@gmx.fr',
    photo: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'L\'équipe ZIGOMAR',
    role: 'Votre place ici',
    roleAr: 'مكانك هنا',
    bio: "Présentateur,DJ,technicien ou chroniqueur : cette vignette est prête pour la présentation de chaque membre du staff. Envoyez votre photo, vos coordonnées et votre bio.",
    email: 'dali007@gmx.fr',
    photo: 'https://images.pexels.com/photos/3784324/pexels-photo-3784324.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <a
          href="./"
          className="inline-flex items-center gap-2 text-white/40 hover:text-[#c8973a] text-sm transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </a>

        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#c8973a] mb-4">Notre staff</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">L'Equipe ZIGOMAR</h1>
          <p className="text-white/30 mt-2" dir="rtl" lang="ar">
            فريق زيڨومار
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <article
              key={member.name}
              className="group rounded-2xl overflow-hidden bg-white/[0.03] border border-white/5 hover:border-[#c8973a]/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <h2 className="text-white font-bold text-xl leading-tight">{member.name}</h2>
                  <p className="text-[#c8973a] text-xs tracking-wider uppercase mt-1 flex items-center gap-1.5">
                    <Mic2 className="w-3 h-3" />
                    {member.role}
                  </p>
                  <p className="text-white/40 text-xs mt-0.5" dir="rtl" lang="ar">
                    {member.roleAr}
                  </p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-white/50 text-sm leading-relaxed mb-4">{member.bio}</p>
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-[#c8973a] transition-colors tracking-wider uppercase"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {member.email}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex items-center gap-3 text-white/30 text-sm">
          <Radio className="w-4 h-4 text-[#c8973a]" />
          <span>Rejoignez l'équipe — contact@ dali007.gmx.fr</span>
          <Music2 className="w-4 h-4 text-[#c8973a]" />
        </div>
      </div>
    </div>
  );
}
