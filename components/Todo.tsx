import { PanResponder, Pressable, StyleSheet, Text, Animated } from 'react-native'
import React, { useRef } from 'react'
import { Task } from '../types/firestore'

interface TodoItemProps {
    todo: Task;
    onToggle: () => void;
    onDelete: () => void;
}

const SWIPE_THRESHOLD = -80
const SCREEN_LEFT = -400

const Todo = ({ todo, onToggle, onDelete }: TodoItemProps) => {
    const translateX = useRef(new Animated.Value(0)).current
    const opacity = useRef(new Animated.Value(1)).current

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gesture) =>
                Math.abs(gesture.dx) > 10,

            onPanResponderMove: (_, gesture) => {
                if (gesture.dx < 0) {
                    translateX.setValue(gesture.dx)
                }
            },

            onPanResponderRelease: (_, gesture) => {
                if (gesture.dx < SWIPE_THRESHOLD) {
                    Animated.parallel([
                        Animated.timing(translateX, {
                            toValue: SCREEN_LEFT,
                            duration: 200,
                            useNativeDriver: true,
                        }),
                        Animated.timing(opacity, {
                            toValue: 0,
                            duration: 200,
                            useNativeDriver: true,
                        }),
                    ]).start(() => onDelete())
                } else {
                    Animated.spring(translateX, {
                        toValue: 0,
                        useNativeDriver: true,
                    }).start()
                }
            },
        })
    ).current

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [{ translateX }],
                    opacity,
                },
            ]}
            {...panResponder.panHandlers}
        >
            <Pressable onPress={onToggle}>
                <Text style={styles.checkbox}>
                    {todo.isDone ? '☑' : '☐'}
                </Text>
            </Pressable>

            <Text
                style={[
                    styles.todoText,
                    todo.isDone && styles.todoTextCompleted,
                ]}
            >
                {todo.taskName}
            </Text>

            <Text>
                Created {todo.createdAt.toDate().toLocaleDateString('fi-FI')}
            </Text>
        </Animated.View>
    )
}

export default Todo

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        marginVertical: 4,
        marginHorizontal: 16,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    checkbox: {
        fontSize: 32,
        marginRight: 12,
    },
    todoText: {
        fontSize: 18,
        color: '#333',
        flex: 1,
    },
    todoTextCompleted: {
        textDecorationLine: 'line-through',
        color: '#999',
    }
})