import firestore from '@react-native-firebase/firestore';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Collections } from '../../utils/collections';
import { NoteFormValues } from '../../models/data/formValues';

const getNotes = createAsyncThunk('notes/getNotes', async () => {
  try {
    const data = await firestore().collection(Collections.NOTES).get();
    const notes = data.docs.map(note => ({
      id: note.id,
      ...note.data(),
    }));
    return notes;
  } catch (error) {
    console.log('❌ Error:', error);
  }
});

const addNote = createAsyncThunk(
  'notes/addNote',
  async (values: NoteFormValues) => {
    try {
      await firestore()
        .collection(Collections.NOTES)
        .add(values)
        .then(() => {
          return true;
        })
        .catch(error => console.error(error));
    } catch (error) {
      console.log('❌ Error:', error);
    }
  },
);

export { getNotes, addNote };
