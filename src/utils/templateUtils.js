/**
 * Template transformation utilities for PlanYourDates
 * Converts template objects to CreateItinerary formData format
 */

/**
 * Converts a template to formData format for CreateItinerary
 * @param {Object} template - Template from itineraryTemplates.js
 * @returns {Object} - formData compatible with CreateItinerary component
 */
export function templateToFormData(template) {
  // Calculate actual date from relativeDate (days from today)
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + template.relativeDate);
  const dateString = targetDate.toISOString().split('T')[0]; // YYYY-MM-DD format

  // Transform activities: add unique IDs and ensure complete structure
  const activitiesWithIds = template.template.activities.map(activity => ({
    id: crypto.randomUUID(),
    startTime: activity.startTime || '',
    endTime: activity.endTime || '',
    title: activity.title || '',
    type: activity.type || 'activity',
    location: {
      name: activity.location?.name || '',
      address: activity.location?.address || '',
      crossStreet: activity.location?.crossStreet || '',
      neighborhood: activity.location?.neighborhood || '',
      mapsUrl: activity.location?.mapsUrl || '',
      stops: activity.location?.stops || null
    },
    notes: activity.notes || '',
    tips: activity.tips || '',
    budget: {
      estimated: activity.budget?.estimated || null,
      actual: null,
      note: activity.budget?.note || ''
    }
  }));

  // Return complete formData object matching CreateItinerary structure
  return {
    title: template.title,
    date: dateString,
    description: template.description,
    creatorName: template.template.creatorName || '',
    keyLocations: template.template.keyLocations || [],
    activities: activitiesWithIds,
    budget: template.template.budget || {
      estimated: { total: 0, breakdown: '' },
      actual: { total: null, breakdown: null }
    }
  };
}

/**
 * Merges template data into existing formData
 * Useful if user already has partial data
 * @param {Object} existingFormData - Current formData state
 * @param {Object} template - Template to merge
 * @returns {Object} - Merged formData
 */
export function mergeTemplateWithFormData(existingFormData, template) {
  const templateFormData = templateToFormData(template);

  return {
    ...existingFormData,
    ...templateFormData,
    // Keep existing creatorName if it exists
    creatorName: existingFormData.creatorName || templateFormData.creatorName
  };
}
