import { useEffect, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  Cloud,
  LogIn,
  LogOut,
  Trash2,
} from 'lucide-react';
import { useFirebaseAuth } from '../contexts/FirebaseContext';
import {
  INTEREST_OPTIONS,
  SUBJECT_OPTIONS,
  type PeeSimulationInput,
} from '../data/peeSimulatorData';
import {
  deleteUserSimulation,
  listUserSimulations,
  sanitizeSimulationTitle,
  saveUserSimulation,
  type SavedPeeSimulation,
} from '../services/peeSimulationsService';

interface SavedSimulationsPanelProps {
  currentInput: PeeSimulationInput;
  onLoadSimulation: (input: PeeSimulationInput) => void;
}

export function SavedSimulationsPanel({
  currentInput,
  onLoadSimulation,
}: SavedSimulationsPanelProps) {
  const { user, authReady, authBusy, authError, signInWithGoogle, signOutUser } =
    useFirebaseAuth();

  const [savedItems, setSavedItems] = useState<SavedPeeSimulation[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [titleInput, setTitleInput] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const uid = user?.uid ?? null;

  useEffect(() => {
    let active = true;
    if (!authReady || !uid) {
      setSavedItems([]);
      return;
    }

    setLoadingList(true);
    setFeedback(null);
    listUserSimulations(uid)
      .then((items) => {
        if (active) setSavedItems(items);
      })
      .catch(() => {
        if (active) {
          setFeedback({
            type: 'error',
            text: 'Não foi possível carregar suas simulações salvas agora.',
          });
        }
      })
      .finally(() => {
        if (active) setLoadingList(false);
      });

    return () => {
      active = false;
    };
  }, [authReady, uid]);

  const defaultSuggestedTitle = () => {
    const interestLabel =
      INTEREST_OPTIONS.find((i) => i.id === currentInput.interest)?.label ??
      currentInput.interest;
    const subjectLabel =
      SUBJECT_OPTIONS.find((s) => s.id === currentInput.subject)?.label ??
      currentInput.subject;
    return `${interestLabel} · ${subjectLabel} (Etapa ${currentInput.stage})`;
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;
    setSaving(true);
    setFeedback(null);
    const chosenTitle = sanitizeSimulationTitle(
      titleInput.trim() || defaultSuggestedTitle()
    );
    try {
      const saved = await saveUserSimulation({
        uid: user.uid,
        displayName: user.displayName,
        title: chosenTitle,
        input: currentInput,
      });
      setSavedItems((prev) => [saved, ...prev].slice(0, 20));
      setTitleInput('');
      setFeedback({
        type: 'success',
        text: 'Cenário ilustrativo salvo na sua conta.',
      });
    } catch {
      setFeedback({
        type: 'error',
        text: 'Não foi possível salvar agora. Verifique se sua conta Google está verificada e tente novamente.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (simulationId: string) => {
    if (!user) return;
    setDeletingId(simulationId);
    setFeedback(null);
    try {
      await deleteUserSimulation(user.uid, simulationId);
      setSavedItems((prev) => prev.filter((item) => item.id !== simulationId));
    } catch {
      setFeedback({
        type: 'error',
        text: 'Não foi possível excluir esta simulação agora.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-6">
      {!user ? (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14294B]/10 text-[#14294B]">
              <Cloud className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#14294B]">
                Salvar simulações na sua conta (opcional)
              </h3>
              <p className="mt-0.5 text-sm leading-relaxed text-[#4B5563]">
                Entre com sua conta Google para guardar cenários ilustrativos e
                reabri-los depois. Não informe nomes nem dados reais de
                estudantes.
              </p>
              {authError && (
                <p className="mt-2 text-sm font-medium text-rose-700">
                  {authError}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!authReady || authBusy}
            onClick={() => void signInWithGoogle()}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#14294B] bg-white px-5 py-2.5 text-sm font-semibold text-[#14294B] transition-colors hover:bg-[#14294B] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>{authBusy ? 'Conectando...' : 'Entrar com Google'}</span>
          </button>
        </div>
      ) : (
        <div>
          <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14294B] text-white">
                <BookmarkCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-[#14294B]">
                  Minhas simulações salvas
                </h3>
                <p className="text-xs text-[#4B5563]">
                  Conectado como{' '}
                  <strong className="font-semibold text-[#14294B]">
                    {user.displayName || user.email}
                  </strong>{' '}
                  · Acesso isolado à sua conta
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={authBusy}
              onClick={() => void signOutUser()}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#14294B] transition-colors hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sair</span>
            </button>
          </div>

          <form
            onSubmit={handleSave}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="sim-title-input" className="sr-only">
              Rótulo ilustrativo da simulação
            </label>
            <input
              id="sim-title-input"
              type="text"
              maxLength={80}
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder={`Ex.: ${defaultSuggestedTitle()} (sem nome real)`}
              className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#14294B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#14294B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E3B6B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Salvando...' : 'Salvar cenário atual'}</span>
            </button>
          </form>

          {(feedback || authError) && (
            <p
              className={`mt-3 text-sm font-medium ${
                feedback?.type === 'success'
                  ? 'text-emerald-800'
                  : 'text-rose-700'
              }`}
            >
              {feedback?.text ?? authError}
            </p>
          )}

          <div className="mt-4">
            {loadingList ? (
              <p className="text-sm text-[#4B5563]">
                Carregando cenários salvos...
              </p>
            ) : savedItems.length === 0 ? (
              <p className="text-sm text-[#4B5563]">
                Nenhum cenário salvo ainda. Ajuste os parâmetros acima e clique
                em &ldquo;Salvar cenário atual&rdquo;.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {savedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onLoadSimulation({
                          nature: item.nature,
                          interest: item.interest,
                          subject: item.subject,
                          stage: item.stage,
                          supports: item.supports,
                        });
                        setFeedback({
                          type: 'success',
                          text: `Cenário "${item.title}" carregado no simulador.`,
                        });
                      }}
                      className="min-h-[44px] min-w-0 flex-1 cursor-pointer text-left"
                    >
                      <span className="block truncate text-sm font-bold text-[#14294B] hover:text-[#D9480F]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-[#4B5563]">
                        {item.nature === 'suplementar'
                          ? 'AEE Suplementar'
                          : 'AEE Complementar'}{' '}
                        · Etapa {item.stage}
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label={`Excluir cenário ${item.title}`}
                      disabled={deletingId === item.id}
                      onClick={() => void handleDelete(item.id)}
                      className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
