export function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  if (month) {
    return `${months[parseInt(month, 10) - 1]} ${year}`;
  }
  return year;
}

export function formatPhoneNumber(phone) {
  if (!phone) return '';
  return phone.replace(/[^\d+\-\s()]/g, '');
}

export function truncateText(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '…';
}

export function generateId(prefix = 'item') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function capitalizeFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function getInitials(name) {
  if (!name) return '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function calculateProgress(resumeData) {
  let filled = 0;
  let total = 6;

  if (resumeData.personal.fullName && resumeData.personal.email) filled++;
  if (resumeData.education.length > 0) filled++;
  if (resumeData.experience.length > 0) filled++;
  if (
    resumeData.skills.technical.length > 0 ||
    resumeData.skills.soft.length > 0
  )
    filled++;
  if (resumeData.projects.length > 0) filled++;
  if (
    resumeData.certifications.length > 0 ||
    resumeData.achievements.length > 0
  )
    filled++;

  return Math.round((filled / total) * 100);
}
