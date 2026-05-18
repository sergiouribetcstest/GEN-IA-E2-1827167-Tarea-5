/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CVAnalysis {
  professionalSummary: string;
  technicalSkills: string[];
  strengths: string[];
  weaknesses: string[];
  yearsOfExperience: number;
  vacancyCompatibility: number; // 0-100
  finalRecommendation: string;
  location?: string;
  workPreference?: string;
}

export interface AnalysisRequest {
  cvText: string;
}

export interface AnalysisResponse {
  analysis?: CVAnalysis;
  error?: string;
}
