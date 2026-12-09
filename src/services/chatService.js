
import { supabase } from './supabase';

export const sendChatMessage = async ({
  message,
  role,
  employeeName,
  reviews,
  chatHistory,
}) => {
  const { data, error } = await supabase.functions.invoke(
    'crystal-ai-chat',
    {
      body: {
        message,
        role,
        employeeName,
        reviews,
        chatHistory,
      },
    }
  );

  if (error) {
    throw new Error(error.message || 'Unable to connect to AI Assistant');
  }

  if (!data?.success) {
    throw new Error(data?.error || 'AI Assistant failed to respond');
  }

  return data.reply;
};
