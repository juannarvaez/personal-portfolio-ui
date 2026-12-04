import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { HOME_MODALS, MODAL_PARAM, modalSlugs, type HomeModalId } from '../constants/home.constants'

/** History state set when this page opens a modal, to tell it apart from a shared link. */
const OPENED_HERE = { modalOpenedHere: true }

function wasOpenedHere(state: unknown): boolean {
  return typeof state === 'object' && state !== null && 'modalOpenedHere' in state
}

export interface ModalParam {
  /** The modal named by `?modal=`, or null when it is missing or unknown. */
  modal: HomeModalId | null
  openModal: (id: HomeModalId) => void
  closeModal: () => void
}

/**
 * The home's open modal, kept in the URL so a reload keeps it and a link can
 * open it (`/?modal=decision-log`).
 *
 * Opening adds a history entry, so Back closes the modal. Closing goes back to
 * that entry when this page opened the modal; when a shared link opened it,
 * closing removes the param instead of leaving the site.
 */
export function useModalParam(): ModalParam {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()

  const value = searchParams.get(MODAL_PARAM)
  const modal = HOME_MODALS.find((id) => modalSlugs[id] === value) ?? null

  const openModal = (id: HomeModalId) => {
    setSearchParams(
      (params) => {
        params.set(MODAL_PARAM, modalSlugs[id])
        return params
      },
      { state: OPENED_HERE, preventScrollReset: true },
    )
  }

  const closeModal = () => {
    if (wasOpenedHere(location.state)) {
      void navigate(-1)
      return
    }
    setSearchParams(
      (params) => {
        params.delete(MODAL_PARAM)
        return params
      },
      { replace: true, preventScrollReset: true },
    )
  }

  return { modal, openModal, closeModal }
}
