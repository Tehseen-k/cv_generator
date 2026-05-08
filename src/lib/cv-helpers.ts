import { CvData } from '@/types/cv';

/** Returns true if parsed data contains at least a name OR any non-empty section */
export function hasMeaningfulCvContent(data: CvData): boolean {
  if (data.personalInfo?.fullName?.trim()) return true;
  if (data.personalInfo?.email?.trim()) return true;
  if (data.summary?.trim()) return true;
  if (data.about?.trim()) return true;
  if (data.intro?.trim()) return true;
  if (data.experience?.length > 0) return true;
  if (data.education?.length > 0) return true;
  if (data.projects?.length > 0) return true;
  if (data.skills?.length > 0) return true;
  if (data.certifications?.length > 0) return true;
  return false;
}

/** Returns true if the user has filled in enough data to move past this step */
export function canProceedFromStep(step: number, data: CvData): boolean {
  switch (step) {
    case 1: // Upload — always can proceed (they may fill manually)
      return true;
    case 2: // Edit — require at least name + email
      return (
        data.personalInfo.fullName.trim().length > 0 &&
        data.personalInfo.email.trim().length > 0
      );
    case 3: // Enhance — always can proceed
      return true;
    case 4: // Template — always can proceed
      return true;
    case 5:
      return true;
    default:
      return true;
  }
}

export function getStepGuardMessage(step: number): string {
  switch (step) {
    case 2:
      return 'Please enter at least your Full Name and Email to continue.';
    default:
      return '';
  }
}
