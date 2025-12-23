import { View, Text, FlatList, Pressable, StyleSheet, TouchableOpacity, Modal, TextInput, Button } from 'react-native'
import React, { useState } from 'react'
import { useTodoData } from '../hook/useTodoData'
import { ChoresScreenProps } from '../types/navigation';
import { Octicons } from '@expo/vector-icons';

const CategoryScreen = ({ navigation }: ChoresScreenProps) => {
    const { categories, loading, error, addCategory, deleteCategory } = useTodoData()
    const [modalOpen, setModalOpen] = useState<boolean>(false)
    const [categoryTitle, setCategoryTitle] = useState<string>("")

    const handelFloatinButton = () => {
        setModalOpen(prev => !prev)
        setCategoryTitle("")
    }


    if (loading) return <Text>Loading...</Text>;
    if (error) return <Text>Error: {error.message}</Text>;

    return (
        <View style={styles.container}>

            <FlatList
                data={categories}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item: category, index: categoryIndex }) => {

                    const items = category?.items || [];
                    const itemsArray = Array.isArray(items) ? items : [];
                    const totalTasks = itemsArray.length;
                    const completedTasks = itemsArray.filter(t => t?.isDone).length;

                    return (
                        <Pressable
                            onPress={() => navigation.navigate("Tasks", {
                                categoryIndex
                            })}>
                            <View style={styles.categoryCard}>
                                <View style={styles.categoryRow}>
                                    <Text style={styles.categoryTitle}>{category.title}</Text>
                                    <Text style={styles.taskCount}>{totalTasks} tasks</Text>
                                    <Text style={styles.completed}>{completedTasks} completed</Text>
                                </View>
                                
                                <Pressable style={styles.deleteButton}
                                    onPress={() => deleteCategory(categoryIndex)}>
                                    <Octicons name='trash' size={46} color="#d43b30ff" />
                                </Pressable>
                            </View>
                            </Pressable>       
                    );
                }}
            />

            <TouchableOpacity style={styles.floatingButton} onPress={handelFloatinButton}>
                <Octicons name='diff-added' size={24} color="white" />
            </TouchableOpacity>

            {modalOpen ? (
                <Modal
                    animationType="fade"
                    transparent
                    statusBarTranslucent
                    visible={modalOpen}
                    onRequestClose={handelFloatinButton}>
                    <View style={styles.modal}>
                        <View style={styles.modalBox}>

                            <TextInput
                                style={styles.categoryName}
                                value={categoryTitle}
                                onChangeText={setCategoryTitle}
                                placeholder='Name for category'
                            />
                            <View style={styles.addClose}>
                                <Pressable
                                    onPress={() => {
                                        addCategory(categoryTitle)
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

        </View>
    )
}

export default CategoryScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    categoryCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginTop: 6,
        marginBottom: 12,
        marginHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    categoryRow: {
        flexDirection: "column"
    },
    categoryTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    deleteButton: {
        backgroundColor: "#ffffff11"
        
    },
    taskCount: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    completed: {
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: '500',
        marginTop: 2,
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
    categoryName: {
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
    modalBox: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 20,
        minWidth: '70%',
        alignItems: 'center',
        minHeight: 150,
        justifyContent: "space-evenly"
    },
    modal: {
        flex: 1,
        borderColor: "#000000",
        borderRadius: 3,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#75757575" 
    },
    addClose: {
        flexDirection: "row",
    }
});