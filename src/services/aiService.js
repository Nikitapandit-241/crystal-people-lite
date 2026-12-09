
import { supabase } from './supabase';

export const generatePerformanceInsights = async (employeeName, reviews) => {

  const { data, error } = await supabase.functions.invoke(
    'hyper-action',
    {
      body: {
        employeeName,
        reviews
      }
    }
  );

  if (error) {
    throw new Error(error.message || 'Unable to connect to AI service');
  }

  if (!data?.success) {
    throw new Error(data?.error || 'Failed to generate AI insights');
  }

  return data.insights;
};
