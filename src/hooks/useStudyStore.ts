import { useCallback, useEffect, useState } from 'react';
import type {
  MasteryStatus,
  MockExamAttempt,
  StudyProgressStore,
  Subject,
} from '../types/exam';
import {
  MAX_MOCK_EXAM_ATTEMPTS,
  STUDY_STORE_STORAGE_KEY,
  createDefaultStudyStore,
  exportStudyStoreJson,
  loadStudyStore,
  parseImportedStudyStore,
  saveStudyStore,
  type ParseStudyStoreResult,
} from '../utils/storage';

export interface SubjectProgress {
  totalTopics: number;
  masteredTopics: number;
  reviewingTopics: number;
  notStartedTopics: number;
  percentMastered: number;
  totalChecklist: number;
  completedChecklist: number;
  totalFlashcards: number;
  knownFlashcards: number;
}

export function getChecklistKey(topicId: string, itemIndex: number): string {
  return `${topicId}::${itemIndex}`;
}

export function useStudyStore() {
  const [store, setStore] = useState<StudyProgressStore>(() => loadStudyStore());
  const [storageError, setStorageError] = useState<string | null>(null);

  const commit = useCallback((updater: (prev: StudyProgressStore) => StudyProgressStore) => {
    setStore((prev) => {
      const next: StudyProgressStore = {
        ...updater(prev),
        version: 1,
        updatedAt: new Date().toISOString(),
      };
      const result = saveStudyStore(next);
      setStorageError(result.ok ? null : (result.error ?? 'Không thể lưu tiến độ học tập.'));
      return next;
    });
  }, []);

  // Keep multiple open browser tabs in sync
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STUDY_STORE_STORAGE_KEY || event.key === null) {
        setStore(loadStudyStore());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setTopicMastery = useCallback(
    (topicId: string, status: MasteryStatus) => {
      commit((prev) => ({
        ...prev,
        mastery: {
          ...prev.mastery,
          [topicId]: status,
        },
      }));
    },
    [commit]
  );

  const toggleChecklistItem = useCallback(
    (topicId: string, itemIndex: number) => {
      const key = getChecklistKey(topicId, itemIndex);
      commit((prev) => ({
        ...prev,
        checklist: {
          ...prev.checklist,
          [key]: !prev.checklist[key],
        },
      }));
    },
    [commit]
  );

  const isChecklistItemChecked = useCallback(
    (topicId: string, itemIndex: number): boolean => {
      return Boolean(store.checklist[getChecklistKey(topicId, itemIndex)]);
    },
    [store.checklist]
  );

  const toggleBookmark = useCallback(
    (exampleId: string) => {
      commit((prev) => {
        const exists = prev.bookmarks.includes(exampleId);
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((id) => id !== exampleId)
            : [...prev.bookmarks, exampleId],
        };
      });
    },
    [commit]
  );

  const setTopicNote = useCallback(
    (topicId: string, note: string) => {
      commit((prev) => {
        const nextNotes = { ...prev.notes };
        if (note.length === 0) {
          delete nextNotes[topicId];
        } else {
          nextNotes[topicId] = note;
        }
        return {
          ...prev,
          notes: nextNotes,
        };
      });
    },
    [commit]
  );

  const toggleKnownFlashcard = useCallback(
    (flashcardId: string) => {
      commit((prev) => {
        const exists = prev.knownFlashcards.includes(flashcardId);
        return {
          ...prev,
          knownFlashcards: exists
            ? prev.knownFlashcards.filter((id) => id !== flashcardId)
            : [...prev.knownFlashcards, flashcardId],
        };
      });
    },
    [commit]
  );

  const recordMockExamAttempt = useCallback(
    (attempt: MockExamAttempt) => {
      commit((prev) => {
        const filtered = prev.mockExamAttempts.filter((item) => item.id !== attempt.id);
        return {
          ...prev,
          mockExamAttempts: [attempt, ...filtered].slice(0, MAX_MOCK_EXAM_ATTEMPTS),
        };
      });
    },
    [commit]
  );

  const updateMockExamAttempt = useCallback(
    (attempt: MockExamAttempt) => {
      commit((prev) => {
        const exists = prev.mockExamAttempts.some((item) => item.id === attempt.id);
        const nextAttempts = exists
          ? prev.mockExamAttempts.map((item) => (item.id === attempt.id ? attempt : item))
          : [attempt, ...prev.mockExamAttempts].slice(0, MAX_MOCK_EXAM_ATTEMPTS);
        return {
          ...prev,
          mockExamAttempts: nextAttempts,
        };
      });
    },
    [commit]
  );

  const deleteMockExamAttempt = useCallback(
    (attemptId: string) => {
      commit((prev) => ({
        ...prev,
        mockExamAttempts: prev.mockExamAttempts.filter((item) => item.id !== attemptId),
      }));
    },
    [commit]
  );

  const getExamAttempts = useCallback(
    (examId: string): MockExamAttempt[] => {
      return store.mockExamAttempts.filter((item) => item.examId === examId);
    },
    [store.mockExamAttempts]
  );

  const toggleRoadmapTask = useCallback(
    (taskId: string) => {
      commit((prev) => {
        const nextChecks = { ...prev.roadmapChecks };
        if (nextChecks[taskId]) {
          delete nextChecks[taskId];
        } else {
          nextChecks[taskId] = true;
        }
        return {
          ...prev,
          roadmapChecks: nextChecks,
        };
      });
    },
    [commit]
  );

  const setRoadmapTasks = useCallback(
    (taskIds: string[], checked: boolean) => {
      if (taskIds.length === 0) {
        return;
      }
      commit((prev) => {
        const nextChecks = { ...prev.roadmapChecks };
        for (const taskId of taskIds) {
          if (taskId.length === 0) {
            continue;
          }
          if (checked) {
            nextChecks[taskId] = true;
          } else {
            delete nextChecks[taskId];
          }
        }
        return {
          ...prev,
          roadmapChecks: nextChecks,
        };
      });
    },
    [commit]
  );

  const importJson = useCallback((rawText: string): ParseStudyStoreResult => {
    const parsed = parseImportedStudyStore(rawText);
    if (!parsed.ok) {
      return parsed;
    }
    const next: StudyProgressStore = {
      ...parsed.data,
      version: 1,
      updatedAt: new Date().toISOString(),
    };
    const saveResult = saveStudyStore(next);
    setStorageError(saveResult.ok ? null : (saveResult.error ?? 'Không thể lưu tiến độ học tập.'));
    setStore(next);
    return { ok: true, data: next };
  }, []);

  const exportJson = useCallback((): string => {
    return exportStudyStoreJson(store);
  }, [store]);

  const resetAll = useCallback(() => {
    const fresh = createDefaultStudyStore();
    const saveResult = saveStudyStore(fresh);
    setStorageError(saveResult.ok ? null : (saveResult.error ?? 'Không thể đặt lại tiến độ.'));
    setStore(fresh);
  }, []);

  const getSubjectProgress = useCallback(
    (subject: Subject): SubjectProgress => {
      let totalTopics = 0;
      let masteredTopics = 0;
      let reviewingTopics = 0;
      let notStartedTopics = 0;
      let totalChecklist = 0;
      let completedChecklist = 0;
      let totalFlashcards = 0;
      let knownFlashcards = 0;

      const knownSet = new Set(store.knownFlashcards);

      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) {
          totalTopics += 1;
          const status: MasteryStatus = store.mastery[topic.id] ?? 'not_started';
          if (status === 'mastered') {
            masteredTopics += 1;
          } else if (status === 'reviewing') {
            reviewingTopics += 1;
          } else {
            notStartedTopics += 1;
          }

          totalChecklist += topic.quickChecklist.length;
          for (let i = 0; i < topic.quickChecklist.length; i += 1) {
            if (store.checklist[getChecklistKey(topic.id, i)]) {
              completedChecklist += 1;
            }
          }

          if (topic.flashcards) {
            totalFlashcards += topic.flashcards.length;
            for (const card of topic.flashcards) {
              if (knownSet.has(card.id)) {
                knownFlashcards += 1;
              }
            }
          }
        }
      }

      const percentMastered =
        totalTopics === 0 ? 0 : Math.round((masteredTopics / totalTopics) * 100);

      return {
        totalTopics,
        masteredTopics,
        reviewingTopics,
        notStartedTopics,
        percentMastered,
        totalChecklist,
        completedChecklist,
        totalFlashcards,
        knownFlashcards,
      };
    },
    [store]
  );

  return {
    store,
    storageError,
    setTopicMastery,
    toggleChecklistItem,
    isChecklistItemChecked,
    toggleBookmark,
    setTopicNote,
    toggleKnownFlashcard,
    recordMockExamAttempt,
    updateMockExamAttempt,
    deleteMockExamAttempt,
    getExamAttempts,
    toggleRoadmapTask,
    setRoadmapTasks,
    importJson,
    exportJson,
    resetAll,
    getSubjectProgress,
  };
}
