import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { completeCodexLogin } from '@/services/authApi';

type CallbackState = 'loading' | 'success' | 'error';

export function OpenAICallbackPage() {
  const [state, setState] = useState<CallbackState>('loading');
  const [message, setMessage] = useState('Completing OpenAI connection...');

  useEffect(() => {
    let cancelled = false;

    async function complete() {
      const params = new URLSearchParams(window.location.search);
      const error = params.get('error') || params.get('error_description');
      if (error) {
        setState('error');
        setMessage(error);
        return;
      }

      try {
        await completeCodexLogin(window.location.href);
        if (cancelled) return;
        setState('success');
        setMessage('OpenAI is connected. Return to the Mr. Market tab and refresh status.');
      } catch (err) {
        if (cancelled) return;
        setState('error');
        setMessage((err as Error).message);
      }
    }

    void complete();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      {state === 'loading' && <Loader2 className="size-9 animate-spin text-muted-foreground" />}
      {state === 'success' && <CheckCircle2 className="size-10 text-accent-green" />}
      {state === 'error' && <XCircle className="size-10 text-accent-red" />}

      <div className="space-y-2">
        <h1 className="text-xl font-semibold text-foreground">
          {state === 'loading'
            ? 'Connecting OpenAI'
            : state === 'success'
              ? 'OpenAI Connected'
              : 'OpenAI Connection Failed'}
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">{message}</p>
      </div>

      <Button type="button" onClick={() => window.location.assign('/')}>
        Back to Mr. Market
      </Button>
    </main>
  );
}
