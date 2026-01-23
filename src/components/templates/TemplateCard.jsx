import { MapPin, Clock, DollarSign, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { THEME_CONFIG } from '../../data/itineraryTemplates';

export default function TemplateCard({ template, onSelect }) {
  const theme = THEME_CONFIG[template.theme];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="card p-6 cursor-pointer group"
      onClick={() => onSelect(template)}
    >
      {/* Theme Badge & City Indicator */}
      <div className="flex items-start justify-between mb-3">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-${theme.color}-100 text-${theme.color}-700`}>
          {theme.label}
        </span>
        {!template.isGeneric && template.city && (
          <span className="text-xs bg-blush text-ink-light px-2 py-1 rounded-full">
            {template.city}
          </span>
        )}
      </div>

      {/* Title & Description */}
      <h3 className="font-playfair text-xl font-semibold text-ink mb-2">
        {template.title}
      </h3>
      <p className="text-sm text-ink-lighter mb-4 line-clamp-2">
        {template.description}
      </p>

      {/* Stats Row */}
      <div className="flex flex-wrap gap-3 text-sm text-ink-lighter mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-rose-400" />
          <span>{template.duration}</span>
        </div>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4 text-rose-400" />
          <span>${template.estimatedBudget}</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4 text-rose-400" />
          <span>{template.template.activities.length} activities</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {template.tags.map(tag => (
          <span key={tag} className="text-xs bg-blush text-ink-light px-2 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-rose-100">
        <span className="text-sm font-medium text-rose-600">Use This Template</span>
        <ChevronRight className="w-5 h-5 text-rose-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}
