/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Suggestion {
  originalSentence?: string;
  suggestedChange: string;
  reason: string;
}

export interface ReviewCategory {
  title: string;
  score: number;
  suggestions: Suggestion[];
}

export interface ResumeReviewResponse {
  overallScore: number;
  categories: {
    objective: ReviewCategory;
    jobMatch: ReviewCategory;
    sideProjects: ReviewCategory;
    formatting: ReviewCategory;
    language: ReviewCategory;
  };
  generalFeedback: string;
}

export interface ReviewRequest {
  resumeText: string;
  jobDescription: string;
}
