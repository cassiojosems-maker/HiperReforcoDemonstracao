import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  AeeNature,
  InterestKey,
  PeeSimulationInput,
  ProgressionStage,
  SubjectKey,
  SupportKey,
} from '../data/peeSimulatorData';

export interface SavedPeeSimulation extends PeeSimulationInput {
  id: string;
  ownerId: string;
  title: string;
  updatedAtMs: number;
}

const VALID_NATURES: AeeNature[] = ['complementar', 'suplementar'];
const VALID_INTERESTS: InterestKey[] = [
  'dinossauros',
  'futebol',
  'trens',
  'planetas',
];
const VALID_SUBJECTS: SubjectKey[] = ['matematica', 'portugues', 'ciencias'];
const VALID_SUPPORTS: SupportKey[] = [
  'mediacao_humana',
  'reducao_distracoes',
  'atividade_impressa',
  'turma_inteira',
];

const ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

export function sanitizeDisplayName(raw: string | null | undefined): string {
  const cleaned = (raw ?? '').trim().slice(0, 80);
  return cleaned.length >= 1 ? cleaned : 'Profissional';
}

export function sanitizeSimulationTitle(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, ' ').slice(0, 80);
  return cleaned.length >= 2 ? cleaned : 'Cenário ilustrativo';
}

export function sanitizeSimulationInput(
  input: PeeSimulationInput
): PeeSimulationInput {
  const nature: AeeNature = VALID_NATURES.includes(input.nature)
    ? input.nature
    : 'complementar';
  const interest: InterestKey = VALID_INTERESTS.includes(input.interest)
    ? input.interest
    : 'dinossauros';
  const subject: SubjectKey = VALID_SUBJECTS.includes(input.subject)
    ? input.subject
    : 'matematica';
  const stage: ProgressionStage =
    input.stage === 1 || input.stage === 2 || input.stage === 3
      ? input.stage
      : 2;

  const uniqueSupports: SupportKey[] = [];
  for (const item of input.supports) {
    if (VALID_SUPPORTS.includes(item) && !uniqueSupports.includes(item)) {
      uniqueSupports.push(item);
    }
    if (uniqueSupports.length >= 4) break;
  }

  return {
    nature,
    interest,
    subject,
    stage,
    supports: uniqueSupports,
  };
}

function createSafeSimulationId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `sim_${Date.now()}_${rand}`;
}

async function ensureUserAnchorDoc(
  uid: string,
  displayName: string | null | undefined
): Promise<void> {
  if (!ID_PATTERN.test(uid)) {
    throw new Error('Identificador de usuário inválido.');
  }
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (existingSnap.exists()) {
    return;
  }

  try {
    await setDoc(userRef, {
      ownerId: uid,
      displayName: sanitizeDisplayName(displayName),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, userPath);
  }
}

export async function listUserSimulations(
  uid: string
): Promise<SavedPeeSimulation[]> {
  if (!ID_PATTERN.test(uid)) return [];
  const colPath = `users/${uid}/peeSimulations`;
  try {
    const q = query(
      collection(db, 'users', uid, 'peeSimulations'),
      where('ownerId', '==', uid),
      limit(20)
    );
    const snapshot = await getDocs(q);
    const items: SavedPeeSimulation[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const updatedTs = data.updatedAt as Timestamp | undefined;
      const sanitized = sanitizeSimulationInput({
        nature: data.nature as AeeNature,
        interest: data.interest as InterestKey,
        subject: data.subject as SubjectKey,
        stage: data.stage as ProgressionStage,
        supports: Array.isArray(data.supports)
          ? (data.supports as SupportKey[])
          : [],
      });
      items.push({
        id: docSnap.id,
        ownerId: String(data.ownerId ?? uid),
        title: sanitizeSimulationTitle(String(data.title ?? '')),
        ...sanitized,
        updatedAtMs:
          updatedTs && typeof updatedTs.toMillis === 'function'
            ? updatedTs.toMillis()
            : 0,
      });
    });
    return items.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function saveUserSimulation(params: {
  uid: string;
  displayName: string | null | undefined;
  title: string;
  input: PeeSimulationInput;
}): Promise<SavedPeeSimulation> {
  const { uid, displayName, title, input } = params;
  await ensureUserAnchorDoc(uid, displayName);

  const sanitizedInput = sanitizeSimulationInput(input);
  const sanitizedTitle = sanitizeSimulationTitle(title);
  const simulationId = createSafeSimulationId();
  const docPath = `users/${uid}/peeSimulations/${simulationId}`;
  const docRef = doc(db, 'users', uid, 'peeSimulations', simulationId);

  try {
    await setDoc(docRef, {
      ownerId: uid,
      title: sanitizedTitle,
      nature: sanitizedInput.nature,
      interest: sanitizedInput.interest,
      subject: sanitizedInput.subject,
      stage: sanitizedInput.stage,
      supports: sanitizedInput.supports,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }

  return {
    id: simulationId,
    ownerId: uid,
    title: sanitizedTitle,
    ...sanitizedInput,
    updatedAtMs: Date.now(),
  };
}

export async function deleteUserSimulation(
  uid: string,
  simulationId: string
): Promise<void> {
  if (!ID_PATTERN.test(uid) || !ID_PATTERN.test(simulationId)) {
    return;
  }
  const docPath = `users/${uid}/peeSimulations/${simulationId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'peeSimulations', simulationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
