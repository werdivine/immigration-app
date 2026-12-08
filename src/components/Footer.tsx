import { Mail, MapPin, Phone } from 'lucide-react';
import {
  DESTINATIONS,
  GLOBAL_OFFICES,
  VISA_CATEGORIES,
  type DestinationId,
  type VisaCategoryId,
} from '../data/wwicsData';
import { WwicsWordmark } from './BrandVisuals';

interface FooterProps {
  onOpenAssessment: (opts?: {
    destination?: DestinationId;
    visaCategory?: VisaCategoryId;
  }) => void;
  onSelectCategory: (categoryId: VisaCategoryId) => void;
  onOpenLegal: (docKey: 'privacy' | 'disclaimer' | 'terms') => void;
}

export function Footer({
  onOpenAssessment,
  onSelectCategory,
  onOpenLegal,
}: FooterProps) {
  return (
    <footer id="footer" className="bg-[#071936] text-slate-300">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16 pb-12">
        {/* 4-Column Global Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Contact Overview */}
          <div>
            <WwicsWordmark inverted />
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Worldwide Immigration Consultancy Services (WWICS) — World’s Largest Immigration Group providing lawful migration, overseas education, and post-landing resettlement since 1993.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href="tel:+911725026000"
                className="flex items-center gap-2 text-slate-200 hover:text-[#f3921b] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#f3921b] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+91-172-502-6000</span>
              </a>
              <a
                href="mailto:info@wwicsgroup.com"
                className="flex items-center gap-2 text-slate-200 hover:text-[#f3921b] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#f3921b] shrink-0" aria-hidden="true" />
                <span>info@wwicsgroup.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Visa Services */}
          <div>
            <h3 className="font-display text-sm font-bold text-white tracking-wide mb-4">
              Visa Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {VISA_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAssessment()}
                  className="text-left font-semibold text-[#f3921b] hover:text-white transition-colors cursor-pointer"
                >
                  Start Free Assessment →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Global Destinations */}
          <div>
            <h3 className="font-display text-sm font-bold text-white tracking-wide mb-4">
              Destinations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <button
                    type="button"
                    onClick={() => onOpenAssessment({ destination: dest.id })}
                    className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {dest.name} — {dest.headlineProgram}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Global Office Locations */}
          <div>
            <h3 className="font-display text-sm font-bold text-white tracking-wide mb-4">
              Global Offices
            </h3>
            <ul className="space-y-4 text-xs leading-relaxed">
              {GLOBAL_OFFICES.map((office) => (
                <li key={office.city} className="flex items-start gap-2">
                  <MapPin
                    className="w-3.5 h-3.5 text-[#f3921b] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">
                      {office.city}, {office.country}
                    </p>
                    <p className="text-slate-400 mt-0.5">{office.address}</p>
                    <p className="text-slate-300 tabular-nums mt-0.5">
                      {office.phone}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Worldwide Immigration Consultancy Services (WWICS Group). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Disclaimer
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Engagement
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
