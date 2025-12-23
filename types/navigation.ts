import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Chores: undefined;
  Tasks: { categoryIndex: number };
};

// Navigation prop types
export type ChoresScreenProps = NativeStackScreenProps<RootStackParamList, 'Chores'>;
export type TasksScreenProps = NativeStackScreenProps<RootStackParamList, 'Tasks'>;
