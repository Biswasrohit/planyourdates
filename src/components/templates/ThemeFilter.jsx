import { Heart, Compass, UtensilsCrossed, Palette } from 'lucide-react';
import { THEME_CONFIG } from '../../data/itineraryTemplates';

const iconMap = {
  Heart,
  Compass,
  UtensilsCrossed,
  Palette
};

export default function ThemeFilter({ selectedTheme, onSelectTheme }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-8">
      {/* All Themes Button */}
      <button
        onClick={() => onSelectTheme(null)}
        className={`btn ${!selectedTheme ? 'btn-primary' : 'btn-secondary'} text-sm`}
      >
        All Themes
      </button>

      {/* Theme Buttons */}
      {Object.entries(THEME_CONFIG).map(([key, config]) => {
        const Icon = iconMap[config.icon];
        const isActive = selectedTheme === key;

        return (
          <button
            key={key}
            onClick={() => onSelectTheme(key)}
            className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'} text-sm inline-flex items-center gap-2`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {config.label}
          </button>
        );
      })}
    </div>
  );
}
