import { supabase } from "./supabase";

export type Quiz = {
  id: number;
  lesson_id: number;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  question_number?: number | null;
  lessons?: {
    id: number;
    title: string;
  } | null;
};

export type QuizInput = {
  lesson_id: number;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  question_number?: number;
};

export async function getQuizzes() {
  const { data, error } = await supabase
    .from("quizzes")
    .select(`
      *,
      lessons (
        id,
        title
      )
    `)
    .order("lesson_id")
    .order("question_number");

  if (error) {
    throw error;
  }

  return data as Quiz[];
}

export async function getQuizById(id: number) {
  const { data, error } = await supabase
    .from("quizzes")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw error;
  }

  return data as Quiz;
}

export async function getLessonQuizzes(lessonId: number) {
  const { data, error } = await supabase
    .from("quizzes")
    .select("*")
    .eq("lesson_id", lessonId)
    .order("question_number");

  if (error) {
    throw error;
  }

  return data as Quiz[];
}

export async function createQuiz(quiz: QuizInput) {
  const { error } = await supabase
    .from("quizzes")
    .insert(quiz);

  if (error) {
    throw error;
  }
}

export async function updateQuiz(id: number, quiz: QuizInput) {
  const { error } = await supabase
    .from("quizzes")
    .update(quiz)
    .eq("id", id);

  if (error) {
    throw error;
  }
}

export async function deleteQuiz(id: number) {
  const { error } = await supabase
    .from("quizzes")
    .delete()
    .eq("id", id);

  if (error) {
    throw error;
  }
}