import { StyleSheet, Text, View, FlatList, TouchableOpacity, Modal, TextInput, Pressable, Alert } from 'react-native'
import React, { useState, useLayoutEffect } from 'react'
import { useTodoData } from '../hook/useTodoData'
import Todo from '../components/Todo'
import { TasksScreenProps } from '../types/navigation'
import { Octicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'


const TodoScreen = ({ route, navigation }: TasksScreenProps) => {
  const { getTasksByIndex, getCategoryByIndex, setTaskDone, addTask, deleteTask, loading, error } = useTodoData();
  const { categoryIndex } = route.params
  const [task, setTask] = useState<string>("")
  const [modalOpen, setModalOpen] = useState<boolean>(false)


  const category = getCategoryByIndex(categoryIndex)
  const tasks = getTasksByIndex(categoryIndex)

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable style={{ marginRight: 12 }} onPress={() => Alert.alert("Info", "You can delete task by swiping to the left")}>
          <Octicons name="info" size={22} />
        </Pressable>
      ),
    })
}, [navigation])

  const handelFloatinButton = () => {
    setModalOpen(prev => !prev)
    setTask("")
  }

  if (loading) return <Text>Loading..</Text>
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <>
      <View style={styles.listContainer} >
        <Text style={styles.title}>{category?.title}</Text>

        <FlatList
          data={tasks}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item: task, index: taskIndex }) => (
            <Todo
              onDelete={() => deleteTask(categoryIndex, taskIndex)}
              todo={task}
              onToggle={() => setTaskDone(categoryIndex, taskIndex)}
            />
          )}
          ListEmptyComponent={<Text style={styles.noTasks}> No tasks </Text>}
        />
      
      </View>
      <TouchableOpacity style={styles.floatingButton} onPress={handelFloatinButton}>
        <Octicons name='diff-added' size={24} color="white" />
      </TouchableOpacity>

      {modalOpen ? (
        <Modal
          animationType="fade"
          transparent
          statusBarTranslucent
          visible={modalOpen}
          onRequestClose={handelFloatinButton}
        >
          <View style={styles.modal}>
            <View style={styles.modalContainer}>
              <TextInput
                style={styles.taskName}
                value={task}
                onChangeText={setTask}
                placeholder='Task name'
              />
              <View style={styles.addClose}>
                <Pressable
                  onPress={() => {
                    addTask(categoryIndex, task)
                    handelFloatinButton()
                  }}>
                  <Text style={styles.Addtext}>Add</Text>
                </Pressable>
                <Pressable
                  onPress={handelFloatinButton}>
                  <Text style={styles.Closetext}>Close</Text>
                </Pressable>
              </View>

            </View>
          </View>
        </Modal>
      ) : null}
    </>
  )
}

export default TodoScreen

const styles = StyleSheet.create({
  listContainer: {
    alignContent: "center",
    marginTop: 16,
    paddingBottom: 16

  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12
  },
  floatingButton: {
    backgroundColor: "#000000",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 60,
    right: 30,
    elevation: 5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modal: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#75757575",
  },
  modalContainer: {
    borderRadius: 24,
    padding: 24,
    minWidth: 300,
    minHeight: 180,
    alignItems: "center",
    backgroundColor: "#ebeaeaff",
    justifyContent: "space-around"
  },
  taskName: {
    fontSize: 24
  },
  Closetext: {
    marginTop: 24,
    paddingHorizontal: 24,
    fontWeight: "bold",
    fontSize: 18,
    color: "#d81010ff"
  },
  Addtext: {
    marginTop: 24,
    paddingHorizontal: 24,
    fontWeight: "bold",
    fontSize: 18,
    color: "#000000ff"
  },
  addClose: {
        flexDirection: "row",
  },
  noTasks: {
    fontSize: 24,
    textAlign: "center",
    marginTop: 52
  }

})