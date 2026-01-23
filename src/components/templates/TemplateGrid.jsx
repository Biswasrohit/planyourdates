import { useState } from 'react';
import TemplateCard from './TemplateCard';
import ThemeFilter from './ThemeFilter';
import itineraryTemplates from '../../data/itineraryTemplates';

export default function TemplateGrid({ onSelectTemplate, maxDisplay = 4 }) {
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [showAll, setShowAll] = useState(false);

  // Filter templates by selected theme
  const filteredTemplates = selectedTheme
    ? itineraryTemplates.filter(t => t.theme === selectedTheme)
    : itineraryTemplates;

  // Limit displayed templates if maxDisplay is set and showAll is false
  const displayedTemplates = (maxDisplay && !showAll)
    ? filteredTemplates.slice(0, maxDisplay)
    : filteredTemplates;

  return (
    <div>
      {/* Theme Filter */}
      <ThemeFilter
        selectedTheme={selectedTheme}
        onSelectTheme={setSelectedTheme}
      />

      {/* Template Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayedTemplates.map(template => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={onSelectTemplate}
          />
        ))}
      </div>

      {/* View All Button (if more templates exist) */}
      {maxDisplay && filteredTemplates.length > maxDisplay && !showAll && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="btn btn-secondary inline-flex items-center gap-2"
          >
            View All {filteredTemplates.length} Templates
          </button>
        </div>
      )}

      {/* Empty State (if no templates match filter) */}
      {displayedTemplates.length === 0 && (
        <div className="text-center py-12">
          <p className="text-ink-lighter text-lg">
            No templates found for this theme. Try selecting a different one!
          </p>
        </div>
      )}
    </div>
  );
}
