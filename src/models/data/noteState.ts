interface Coordinate {
  latitude: number;
  longitude: number;
}

interface Note {
  id: string;
  address: string;
  coordinate: Coordinate;
  description: string;
  title: string;
  userId: string;
}

interface NoteState {
  notes: Note[];
  pending: boolean;
  pendingAdd: boolean;
  addStatus: boolean;
}

export type { Coordinate, Note, NoteState };
