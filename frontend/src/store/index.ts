import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';

/**
 * State Store - Observer Pattern
 * Centralized state management for real-time data sync across components
 */

// Action Types
const SET_ANALYTICS_DATA = 'SET_ANALYTICS_DATA';
const SET_KPIS = 'SET_KPIS';
const SET_LOADING = 'SET_LOADING';
const SET_ERROR = 'SET_ERROR';
const UPDATE_FILTERS = 'UPDATE_FILTERS';

// Initial State
const initialState = {
  analytics: {
    charts: [],
    tables: [],
    summary: {}
  },
  kpis: [],
  filters: {
    dateRange: {
      start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    metrics: ['revenue', 'users']
  },
  loading: false,
  error: null
};

// Reducer
const dashboardReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case SET_ANALYTICS_DATA:
      return {
        ...state,
        analytics: action.payload,
        loading: false
      };
    case SET_KPIS:
      return {
        ...state,
        kpis: action.payload,
        loading: false
      };
    case SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
    case SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case UPDATE_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };
    default:
      return state;
  }
};

// Root Reducer
const rootReducer = combineReducers({
  dashboard: dashboardReducer
});

// Action Creators
export const setAnalyticsData = (data: any) => ({
  type: SET_ANALYTICS_DATA,
  payload: data
});

export const setKPIs = (kpis: any) => ({
  type: SET_KPIS,
  payload: kpis
});

export const setLoading = (loading: boolean) => ({
  type: SET_LOADING,
  payload: loading
});

export const setError = (error: string | null) => ({
  type: SET_ERROR,
  payload: error
});

export const updateFilters = (filters: any) => ({
  type: UPDATE_FILTERS,
  payload: filters
});

// Store
const store = createStore(rootReducer, applyMiddleware(thunk));

export type RootState = ReturnType<typeof rootReducer>;
export default store;