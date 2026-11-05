import { createContext, useContext, useMemo } from 'react'
import {
  aboutParagraphs,
  blogPosts,
  fullstackProof,
  portfolioPositioning,
  projects,
  skillsByCategory
} from '@/data/portfolioData'

const fallbackData = {
  profile: {
    name: 'Alebel Fetene',
    role: 'Full-stack software engineer',
    email: 'alebelfetene12@gmail.com',
    phone: '+251962514217',
    location: 'Addis Ababa, Ethiopia'
  },
  projects,
  skillsByCategory,
  blogPosts,
  aboutParagraphs,
  portfolioPositioning,
  fullstackProof
}

const PortfolioContext = createContext({
  data: fallbackData,
  loading: false,
  error: null,
  source: 'local'
})

export function PortfolioProvider({ children }) {
  const value = useMemo(
    () => ({
      data: fallbackData,
      loading: false,
      error: null,
      source: 'local'
    }),
    []
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}
