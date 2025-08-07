import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import Home from './App.jsx'
import Result from './Result.jsx'

const rootRoute = createRootRoute()

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const resultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/result',
  component: Result,
})

const routeTree = rootRoute.addChildren([homeRoute, resultRoute])

export const router = createRouter({ routeTree })
