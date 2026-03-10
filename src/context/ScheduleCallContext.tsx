import { createContext, useContext, useState, type FC, type PropsWithChildren } from 'react'
import { ScheduleCallModal } from '../components/common/ScheduleCallModal'

interface ScheduleCallContextType {
    isScheduleModalOpen: boolean
    openScheduleModal: () => void
    closeScheduleModal: () => void
}

const ScheduleCallContext = createContext<ScheduleCallContextType | undefined>(undefined)

export const useScheduleCall = () => {
    const context = useContext(ScheduleCallContext)
    if (!context) {
        throw new Error('useScheduleCall must be used within a ScheduleCallProvider')
    }
    return context
}

export const ScheduleCallProvider: FC<PropsWithChildren> = ({ children }) => {
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)

    const openScheduleModal = () => setIsScheduleModalOpen(true)
    const closeScheduleModal = () => setIsScheduleModalOpen(false)

    return (
        <ScheduleCallContext.Provider value={{ isScheduleModalOpen, openScheduleModal, closeScheduleModal }}>
            {children}
            <ScheduleCallModal
                isOpen={isScheduleModalOpen}
                onClose={closeScheduleModal}
            />
        </ScheduleCallContext.Provider>
    )
}
