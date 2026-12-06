import type { ComponentType } from 'react'
import StatePage from './01-state/Page'
import PropsVsStatePage from './02-props-vs-state/Page'
import ContextPage from './03-context/Page'
import ContextVsStatePage from './04-context-vs-state/Page'
import RerenderPage from './05-rerender/Page'
import UpdatingStatePage from './06-updating-state/Page'
import BatchingPage from './07-batching/Page'

export type Topic = { path: string; title: string; question: string; Page: ComponentType }

export const topics: Topic[] = [
  { path: 'state', title: 'State і контрольований input', question: 'Навіщо потрібен стейт? Як прив\'язати значення інпуту до стейта?', Page: StatePage },
  { path: 'props-vs-state', title: 'Props vs State', question: 'В чому різниця між пропсами та стейтом?', Page: PropsVsStatePage },
  { path: 'context', title: 'Context', question: 'Як працює контекст?', Page: ContextPage },
  { path: 'context-vs-state', title: 'Context vs State', question: 'Коли потрібен контекст, а коли стейт?', Page: ContextVsStatePage },
  { path: 'rerender', title: 'Що викликає ре-рендер', question: 'Що викликає ререндер?', Page: RerenderPage },
  { path: 'updating-state', title: 'Правильне оновлення state', question: 'Як правильно змінювати стейт?', Page: UpdatingStatePage },
  { path: 'batching', title: 'Batching (додатково)', question: 'Опціонально: що таке батчинг оновлень стейта?', Page: BatchingPage },
]
