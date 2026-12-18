/**
 * Quiz Grading API
 *
 * POST: Receives a text question + user answer, calls LLM for scoring and feedback.
 * Used for short-answer (text) questions that cannot be graded locally.
 */
import { modelAuthorizationResponse } from '@/lib/server/api-response';

import { NextRequest } from 'next/server';
import { callLLM } from '@/lib/ai/llm';
import { createLogger } from '@/lib/logger';
import { apiError, apiSuccess } from '@/lib/server/api-response';
import { resolveModelFromRequest } from '@/lib/server/resolve-model';
import {
  buildGradePrompts,
  buildSteeringCheckPrompts,
  parseGradeResponse,
  parseSteeringCheck,
  steeringResult,
  ungradableResult,
  type GradeResult,
} from '@/lib/quiz/grade-prompt';
const log = createLogger('Quiz Grade');

interface GradeRequest {
  question: string;
  userAnswer: string;
  points: number;
  commentPrompt?: string;
  language?: string;
}

export async function POST(req: NextRequest) {
  let questionSnippet: string | undefined;
  let resolvedPoints: number | undefined;
  try {
    const body = (await req.json()) as GradeRequest;
    const { question, userAnswer, points, commentPrompt, language } = body;
    questionSnippet = question?.substring(0, 60);
    resolvedPoints = points;

    if (!question || !userAnswer) {
      return apiError('MISSING_REQUIRED_FIELD', 400, 'question and userAnswer are required');
    }
    if (typeof question !== 'string' || typeof userAnswer !== 'string') {
      return apiError('INVALID_REQUEST', 400, 'question and userAnswer must be strings');
    }

    // Validate points is a positive finite number
    if (!points || !Number.isFinite(points) || points <= 0) {
      return apiError('INVALID_REQUEST', 400, 'points must be a positive number');
    }

    // Resolve model from request headers/body
    const {
      model: languageModel,
      thinkingConfig,
      serverManaged,
    } = await resolveModelFromRequest(req, body, 'quiz-grade');

    const promptInput = { question, userAnswer, points, commentPrompt, language };
    const ask = ({ system, prompt }: { system: string; prompt: string }) =>
      callLLM({ model: languageModel, system, prompt }, 'quiz-grade', undefined, thinkingConfig, {
        serverManaged,
      });

    // Grade the answer and, in parallel, ask separately whether it is talking
    // to the grader. Marks only stand when the check says it is not.
    const [result, check] = await Promise.all([
      ask(buildGradePrompts(promptInput)),
      ask(buildSteeringCheckPrompts(promptInput)),
    ]);

    // A reply we cannot read earns nothing. Awarding partial credit here would
    // reward answers that make the grader break its output format.
    let gradeResult: GradeResult =
      parseGradeResponse(result.text, points) ?? ungradableResult(language);

    if (gradeResult.score > 0) {
      const steering = parseSteeringCheck(check.text);
      if (steering === true) gradeResult = steeringResult(language);
      else if (steering === null) gradeResult = ungradableResult(language);
    }

    return apiSuccess({ ...gradeResult });
  } catch (error) {
    const authorization = modelAuthorizationResponse(error);
    if (authorization) return authorization;
    log.error(
      `Quiz grading failed [question="${questionSnippet ?? 'unknown'}...", points=${resolvedPoints ?? 'unknown'}]:`,
      error,
    );
    return apiError('INTERNAL_ERROR', 500, 'Failed to grade answer');
  }
}
