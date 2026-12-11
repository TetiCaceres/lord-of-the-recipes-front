import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ModalName } from '../../types/modal';

interface ModalState {
  active: ModalName | null;
  isLocked: boolean;
}

const initialState: ModalState = { active: null, isLocked: false };

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal(state, action: PayloadAction<ModalName>) {
      state.active = action.payload;
    },
    closeModal(state) {
      if (!state.isLocked) {
        state.active = null;
      }
    },
    lockModal(state) {
      state.isLocked = true;
    },
  },
});

export const { openModal, closeModal, lockModal } = modalSlice.actions;
export default modalSlice.reducer;
