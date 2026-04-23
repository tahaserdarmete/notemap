import { createSlice } from '@reduxjs/toolkit';
import { getNotes, addNote } from '../actions/notesActions';
import { NoteState } from '../../models/data/noteState';

const initialState: NoteState = {
  notes: [],
  pending: false,
  pendingAdd: false,
  addStatus: false,
};

export const noteSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    closeModal: state => {
      state.addStatus = false;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getNotes.pending, (state, action) => {
        state.pending = true;
      })
      .addCase(getNotes.fulfilled, (state, action) => {
        state.pending = false;
        state.notes = action.payload;
      })
      .addCase(getNotes.rejected, (state, action) => {
        state.pending = false;
      })
      .addCase(addNote.pending, (state, action) => {
        state.pendingAdd = true;
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.pendingAdd = false;
        state.addStatus = true;
      })
      .addCase(addNote.rejected, (state, action) => {
        state.pendingAdd = false;
      });
  },
});

export const { closeModal } = noteSlice.actions;

export default noteSlice.reducer;
