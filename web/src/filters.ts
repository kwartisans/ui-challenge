import type { Category } from './data/mockTopics'

export type Filter = 'All' | Category

export const FILTERS: Filter[] = ['All', 'Labour', 'Land', 'Family', 'Business']