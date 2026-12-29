/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, ReactNode } from 'react'

type AdminContextType = {
  adminOpen: boolean
  setAdminOpen: (open: boolean) => void
  adminAuthed: boolean
  setAdminAuthed: (authed: boolean) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [adminOpen, setAdminOpen] = useState(false)
  const [adminAuthed, setAdminAuthed] = useState(false)
  return (
    <AdminContext.Provider value={{ adminOpen, setAdminOpen, adminAuthed, setAdminAuthed }}>
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}
