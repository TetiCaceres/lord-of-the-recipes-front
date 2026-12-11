import type { RootState } from '../store';

export const selectActiveModal = (state: RootState) => state.modal.active;
export const selectIsModalLocked = (state: RootState) => state.modal.isLocked;
